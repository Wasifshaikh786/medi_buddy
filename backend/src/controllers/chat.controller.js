const path = require("path");
const Chat = require("../models/Chat");
const medicalData = require("../data/medicalData.json");
const medicalFlow = require("../data/medicalFlow.json");

exports.chatController = async (req, res) => {
    try {
        const { message, sessionId } = req.body;

        if (!message) {
            return res.status(400).json({ success: false, message: "Message is required" });
        }

        const cleanMsg = message.toLowerCase().trim();

        // ==========================================
        // 🧠 BRAIN ENGINE LAYER: SESSION CONTEXT MATRIX
        // ==========================================
        let previousContext = null;
        let currentStage = "STAGE_1";
        let previousLanguage = null;
        let lastBotQuestion = null;
        let currentChat = null;

        if (sessionId && sessionId !== "null" && sessionId !== "") {
            currentChat = await Chat.findById(sessionId);
            if (currentChat && currentChat.messages.length > 0) {
                for (let i = currentChat.messages.length - 1; i >= 0; i--) {
                    if (currentChat.messages[i].role === "bot" && currentChat.messages[i].contextDisease) {
                        previousContext = currentChat.messages[i].contextDisease;
                        currentStage = currentChat.messages[i].contextStage || "STAGE_1";
                        previousLanguage = currentChat.messages[i].text.includes("AAPKI PARESHANI") ? "hinglish" : "english";
                        
                        // Extracting the exact last question to repeat if out-of-context detected
                        const parts = currentChat.messages[i].text.split("MERA DIAGNOSTIC SAWAL:\n");
                        const partsEng = currentChat.messages[i].text.split("MY DIAGNOSTIC QUESTION:\n");
                        const followUpParts = currentChat.messages[i].text.split("MERA FOLLOW-UP SAWAL:\n");
                        const followUpPartsEng = currentChat.messages[i].text.split("MY FOLLOW-UP QUESTION:\n");
                        const reqParts = currentChat.messages[i].text.split("DECISION REQUIRED</b>:\n");

                        if (parts[1]) lastBotQuestion = parts[1];
                        else if (partsEng[1]) lastBotQuestion = partsEng[1];
                        else if (followUpParts[1]) lastBotQuestion = followUpParts[1];
                        else if (followUpPartsEng[1]) lastBotQuestion = followUpPartsEng[1];
                        else if (reqParts[1]) lastBotQuestion = reqParts[1];
                        break;
                    }
                }
            }
        }

        // Language Detection Setup
        let isHinglish = /[a-z]*(hai|hu|ko|par|kya|batao|dard|bukhar|ulti|pet|sir|sar|pair|gala|khansi|khujli)[a-z]*/i.test(cleanMsg);
        if (previousLanguage) {
            isHinglish = previousLanguage === "hinglish";
        }

        // Context Flags
        const isAffirmative = /^(haan|han|yes|yep|yeah|true|sure|ok|okay|hnn|hn|hnji|haanji|lag raha hai|thik|dikha|dikhta)/i.test(cleanMsg) || cleanMsg === "hn" || cleanMsg === "han";
        const isNegative = /^(nahi|nah|no|nope|false|naa|not|never)/i.test(cleanMsg);
        const isProlonged = /(3|4|5|\bthree\b|\bfour\b|\bfive\b)\s*(day|din|dino|days)|(kuch dino|pichle|since)/i.test(cleanMsg);
        const isTimelineAnswer = isProlonged || /\b(1|2|3|4|5|6|7|one|two|three|four|five)\b/i.test(cleanMsg) || isAffirmative || isNegative;

        // ==========================================
        // 2. HIGH-PRIORITY MULTI-DISEASE MATCHING ENGINE
        // ==========================================
        let problem = "";

        // 🔥 CRITICAL OVERRIDE: Chest discomfort checks first to guarantee immediate guardrail bypass
        if (cleanMsg.includes("chest") || cleanMsg.includes("heart") || cleanMsg.includes("seene me dard") || cleanMsg.includes("seena dard")) {
            problem = "chest_pain";
        } else {
            // Dynamic JSON parser scans all 12 entries flawlessly
            for (const [key, dataNode] of Object.entries(medicalData.diseases)) {
                const matched = dataNode.keywords.some(kw => cleanMsg.includes(kw));
                if (matched) {
                    problem = key;
                    break;
                }
            }
        }

        // 🧠 Context fallback verification rules
        if (!problem && previousContext) {
            // Check structural validity for ongoing step interaction loops
            if (currentStage === "STAGE_2" && !isTimelineAnswer) {
                problem = "OUT_OF_CONTEXT";
            } else if (currentStage === "STAGE_3" && !isAffirmative && !isNegative && !cleanMsg.includes("thand") && !cleanMsg.includes("chills") && !cleanMsg.includes("vomit") && !cleanMsg.includes("dard") && !cleanMsg.includes("shortness") && !cleanMsg.includes("saans") && !cleanMsg.includes("sweat")) {
                problem = "OUT_OF_CONTEXT";
            } else if (currentStage === "STAGE_DOCTOR_OFFER" && !isAffirmative && !isNegative) {
                problem = "OUT_OF_CONTEXT";
            } else {
                problem = previousContext;
            }
        }

        // Handle mid-conversation out-of-context disruption explicitly
        if (problem === "OUT_OF_CONTEXT") {
            const warningText = isHinglish 
                ? `⚠️ <b>MediBuddy Notice</b>: Main is baat ko samajh nahi pa raha hu. Kripya sirf apni sehat se juda sahi jawab dein taaki main sahi assessment kar saku.\n\n----------------------------------------\n🔄 <b>MERA PICHLA SAWAL WAPAS REPEAT:</b>\n${lastBotQuestion || "Kripya apne symptoms ka sahi details batayein."}`
                : `⚠️ <b>MediBuddy Notice</b>: I cannot understand this response. Please provide a relevant health-related answer so that I can analyze your symptoms accurately.\n\n----------------------------------------\n🔄 <b>REPEATING MY LAST QUESTION:</b>\n${lastBotQuestion || "Please provide the correct details of your symptoms."}`;
            
            return res.json({
                success: true,
                sessionId,
                reply: warningText
            });
        }

        // Global Out-of-Context Guardrail
        if (!problem && !medicalData.medicalKeywords.some(kw => cleanMsg.includes(kw))) {
            return res.json({
                success: true,
                reply: isHinglish
                    ? "⚠️ <b>MediBuddy Notice</b>: Mujhe sirf medical sawalon aur bimariyon ke surakshit gharelu nuskhe batane ke liye banaya gaya hai. Main coding ya baaki baaton ka jawab nahi de sakta. Kripya sehat se juda sawal puchein."
                    : "⚠️ <b>MediBuddy Notice</b>: I am designed exclusively to address medical queries and symptoms analysis. I cannot assist with non-medical context tasks."
            });
        }

        if (!problem) {
            return res.json({
                success: true,
                problem: "unknown",
                reply: isHinglish
                    ? "🤔 Main aapke symptoms ko poori tarah samajh nahi pa raha hu. Kripya thoda saaf batayein (jaise: 'mujhe sir dard hai' ya 'I have chest pain')."
                    : "🤔 I couldn't isolate your symptom accurately. Please state your discomfort clearly (e.g., 'I have extreme chest pain' or 'I have leg pain')."
            });
        }

        // ==========================================
        // 📚 ALL DISEASES COMPREHENSIVE DATASET ENGINE
        // ==========================================
        const targetedDisease = medicalData.diseases[problem];
        
        // 🚀 DYNAMIC GENERATION LAYER: Builds master dataset dynamically straight from medicalData.json
        const masterEasyEnglishDataset = {};
        Object.keys(medicalData.diseases).forEach((key) => {
            const diseaseSource = medicalData.diseases[key];
            
            // Clean extraction parsing mapping fallback questions dynamically
            let q1 = diseaseSource.question || "How many days has this symptom persisted?";
            let q2 = "Are you experiencing any parallel progressive parameters, dizziness, or sharp bodily spasms?";
            let critAlert = "🚨 EMERGENCY ALERT STATUS: Severe symptoms detected over a prolonged track. I cannot safely process home remedy workflows any further. Proceed to a physician right away.";

            if (key === "fever") {
                q2 = "Are you experiencing chills, shivering, heavy body pain, or red skin rashes along with this fever?";
                critAlert = "🚨 EMERGENCY ALERT STATUS: Having continuous fever along with progressive symptoms like chills indicates an active internal infection. Looking at these worsening signs, I cannot give you any more home remedies. You must visit a doctor immediately.";
            } else if (key === "headache") {
                q2 = "Are you feeling a vomiting sensation, or is the pain getting much worse when you see bright light or hear loud sounds?";
                critAlert = "🚨 EMERGENCY ALERT STATUS: A persistent headache combined with sensory triggers or vomiting indicates migraine cycles or nerve stress. Looking at these signs, I cannot offer further home care remedies. Please visit a specialist desk immediately.";
            } else if (key === "stomach") {
                q2 = "Are you experiencing matching complications like loose motions, continuous vomiting, or burning sensations during urination?";
                critAlert = "🚨 EMERGENCY ALERT STATUS: Continuous sharp abdominal pain accompanied by gastric complications indicates severe gastrointestinal infections. I cannot recommend further home remedies at this stage. Proceed to a clinic desk immediately.";
            } else if (key === "leg_pain") {
                q2 = "Is there any visible sudden swelling, red patches, or does the leg feel hot when you touch it?";
                critAlert = "🚨 EMERGENCY ALERT STATUS: Leg pain accompanied by localized heat, swelling, or complete inability to bear weight indicates deep vascular strain or structural muscle trauma. I cannot suggest further home care remedies. Please consult a specialist directly.";
            } else if (key === "chest_pain") {
                q2 = "Are you feeling any matching severe complications like shortness of breath, continuous dizziness, or cold sweating?";
                critAlert = "🚨 EMERGENCY ALERT STATUS: Severe or radiating chest pressure accompanied by sweating or breathlessness indicates active cardiac risk or internal respiratory trauma. Looking at these red-flag signs, I cannot suggest further home care alternatives. You must reach an emergency room or doctor immediately.";
            } else if (key === "cough") {
                q2 = "Are you facing an elevated thermal spike, wheezing sounds while breathing, or deep chest tightness?";
                critAlert = "🚨 EMERGENCY ALERT STATUS: Worsening dry cough loops accompanied by wheezing indicate active bronchial contractions or secondary pulmonary infections. Assessment workflow suggests immediate specialist validation.";
            } else if (key === "vomiting") {
                q2 = "Are you completely unable to keep liquids down, or are you noting structural spikes of parallel visual dizziness?";
                critAlert = "🚨 EMERGENCY ALERT STATUS: Prolonged emesis loops with fluid rejection trends trigger heavy baseline dehydration parameters. Home remedies are discontinued. Connect with a clinical assessor desk immediately.";
            } else if (key === "asthma") {
                q2 = "Are you completely unable to clear standard sentences in a single breath or facing cyanotic patterns?";
                critAlert = "🚨 EMERGENCY ALERT STATUS: Extreme airway tight bounds require immediate emergency systemic bronchodilators. Home rems are restricted. Report to respiratory critical care desks immediately.";
            }

            masterEasyEnglishDataset[key] = {
                title: diseaseSource.title ? diseaseSource.title.toUpperCase() : `${key.toUpperCase()} CONSULTATION`,
                desc: `Clinical evaluation profile mapping for targeted discomfort zones associated with ${key.toLowerCase()} parameters.`,
                remedies: diseaseSource.remedies || ["Maintain full metabolic bed rest protocols.", "Ensure continuous micro hydration flows."],
                stage1Question: q1,
                stage2Alert: `🛑 IMPORTANT NOTICE: Prolonged exposure arrays tracking continuous ${key.toLowerCase()} loops are flagged for close monitoring.`,
                stage2Question: q2,
                stage3CriticalAlert: critAlert,
                doctorUnit: diseaseSource.doctor?.department || "General Clinical Health & Medicine Desk"
            };
        });

        // Dynamic fallback bindings using our auto-generated tree framework
        const fNodeHin = medicalFlow.diseases[problem] || medicalFlow.diseases["fever"];
        const fNodeEng = masterEasyEnglishDataset[problem] || masterEasyEnglishDataset["fever"];

        const activeRemediesHin = fNodeHin.remedies || ["Aaram karein.", "Paani pijiye."];
        const activeRemediesEng = fNodeEng.remedies || ["Take adequate rest.", "Stay hydrated."];

        let botReplyText = "";
        let nextStage = "STAGE_1";

        // ==========================================
        // 🧠 MEMORY ENGINE: MULTI-STEP DIAGNOSTIC PATH
        // ==========================================
        if (currentStage === "STAGE_1") {
            nextStage = "STAGE_2";
            if (isHinglish) {
                botReplyText = `🏥 MEDIBUDDY HEALTH ADVICE\n`;
                botReplyText += `----------------------------------------\n`;
                botReplyText += `AAPKI PARESHANI: ${fNodeHin.title || fNodeEng.title}\n`;
                botReplyText += `AASAN SHABDON ME: ${fNodeHin.desc || 'Symptom indications mapping evaluation.'}\n\n`;
                botReplyText += `<b>🏡 GHARELU UPAY (HOME REMEDIES):</b>\n`;
                activeRemediesHin.forEach((rem, idx) => { botReplyText += `${idx + 1}. ${rem}\n\n`; });
                botReplyText += `----------------------------------------\n`;
                botReplyText += `🔄 MERA DIAGNOSTIC SAWAL:\n${fNodeHin.stage1Question || fNodeEng.stage1Question}`;
            } else {
                botReplyText = `🏥 MEDIBUDDY HEALTH SUMMARY\n`;
                botReplyText += `----------------------------------------\n`;
                botReplyText += `<b>CONDITION FOCUSED:</b> ${fNodeEng.title}\n`;
                botReplyText += `<b>IN SIMPLE WORDS:</b> ${fNodeEng.desc}\n\n`;
                botReplyText += `<b>🏡 SAFE HOME REMEDIES:</b>\n`;
                activeRemediesEng.forEach((rem, idx) => { botReplyText += `${idx + 1}. ${rem}\n\n`; });
                botReplyText += `----------------------------------------\n`;
                botReplyText += `🔄 MY DIAGNOSTIC QUESTION:\n${fNodeEng.stage1Question}`;
            }

        } else if (currentStage === "STAGE_2") {
            nextStage = "STAGE_3";
            if (isHinglish) {
                botReplyText = `🏥 MEDIBUDDY MEDICAL ADVISORY\n`;
                botReplyText += `----------------------------------------\n`;
                botReplyText += `${fNodeHin.stage2Alert || fNodeEng.stage2Alert}\n\n`;
                botReplyText += `🏡 SUPPORTIVE GENERAL STEPS:\n`;
                botReplyText += `• Hydration level badhayein aur complete rest modes switch karein.\n• Kisi heavy dynamic exercise ya physical work load ko block karein.\n\n`;
                botReplyText += `----------------------------------------\n`;
                botReplyText += `🔄 MERA FOLLOW-UP SAWAL:\n${fNodeHin.stage2Question || fNodeEng.stage2Question}`;
            } else {
                botReplyText = `🏥 MEDIBUDDY MEDICAL ADVISORY\n`;
                botReplyText += `----------------------------------------\n`;
                botReplyText += `${fNodeEng.stage2Alert}\n\n`;
                botReplyText += `🏡 SUPPORTIVE GENERAL STEPS:\n`;
                botReplyText += `• Maximize your fresh water intake levels and switch to complete body rest mode.\n• Strictly avoid any hard physical load parameters or heavy stressful tasks.\n\n`;
                botReplyText += `----------------------------------------\n`;
                botReplyText += `🔄 MY FOLLOW-UP QUESTION:\n${fNodeEng.stage2Question}`;
            }

        } else if (currentStage === "STAGE_3") {
            if (isAffirmative || cleanMsg.includes("thand") || cleanMsg.includes("chills") || cleanMsg.includes("vomit") || cleanMsg.includes("dard") || cleanMsg.includes("sujan") || cleanMsg.includes("swelling") || cleanMsg.includes("shortness") || cleanMsg.includes("saans") || cleanMsg.includes("sweat") || cleanMsg.includes("breath")) {
                nextStage = "STAGE_DOCTOR_OFFER";
                if (isHinglish) {
                    botReplyText = `🏥 MEDIBUDDY CRITICAL ADVISORY STATUS\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `🛑 <b>⚠️ APKI DIAGNOSTIC REPORT</b>: Aapne bataya ki aapko prolonged symptoms hain aur saath me advanced complications bhi dikh rahe hain.\n\n`;
                    botReplyText += `👉 <b><u>Aapke in badhte hue lakshano ko dekhte hue ab main aapko koi aur home remedies nahi de sakta</u></b>. Aise cases me gharelu nuskhe kaam nahi karenge aur risk lena theek nahi hoga. Aapko turant ek specialist doctor se milna chahiye.\n\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `🔄 <b>DECISION REQUIRED</b>: Kya main aapke symptoms ke aadhar par is field ke kuch <b>Top Specialized Doctors</b> ya hospitals suggest karu? (Kripya batayein: <b>Haan</b> / <b>Nahi</b>)`;
                } else {
                    botReplyText = `🏥 MEDIBUDDY CRITICAL ADVISORY STATUS\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `🛑 <b>⚠️ YOUR DIAGNOSTIC REPORT</b>: You have reported ongoing continuous symptoms accompanied by advanced complications.\n\n`;
                    botReplyText += `👉 <b><u>Looking at your worsening signs, I cannot give you any more home remedies</u></b>. Supportive home care is not enough for this medical condition, and taking a risk is completely unsafe. You must visit a specialist doctor immediately.\n\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `🔄 <b>DECISION REQUIRED</b>: Should I recommend some of our panel's <b>Top Specialized Doctors</b> or clinics for your condition? (Please reply: <b>Yes</b> / <b>No</b>)`;
                }
            } else {
                nextStage = "STAGE_END";
                if (isHinglish) {
                    botReplyText = `Green MAP INTEGRITY DETECTED\n🏥 MEDIBUDDY WELLNESS SUMMARY\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `Aapke basic indicators stable hain. Agar remedies se 24 ghante me aaram na mile toh close inspection zaroori hai.\n\n`;
                    botReplyText += `💚 Get Well Soon! Apni sehat ka dhyan rakhein aur aaram karein.`;
                } else {
                    botReplyText = `🏥 MEDIBUDDY WELLNESS SUMMARY\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `Your primary health indicators look stable for now. If your discomfort does not settle down within 24 hours, dynamic clinical checkup is advised.\n\n`;
                    botReplyText += `💚 Get Well Soon! Take care of your health and maintain full rest.`;
                }
            }

        } else if (currentStage === "STAGE_DOCTOR_OFFER") {
            nextStage = "STAGE_END";
            if (isAffirmative) {
                const docName = targetedDisease?.doctor?.name || "Dr. S. K. Sharma (Senior Consultant)";
                const docDept = fNodeEng.doctorUnit || targetedDisease?.doctor?.department || "Specialist Emergency Clinic Desk";

                if (isHinglish) {
                    botReplyText = `🏥 MEDIBUDDY TOP SPECIALIST RECOMMENDATION\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `Aapki halat aur complex symptoms ko analyze karke, hum aapko hamare panel ke sabse best qualified expert aur clinic unit suggest kar rahe hain:\n\n`;
                    botReplyText += `👨‍⚕️ <b>TOP CONSULTING DOCTOR</b>: ${docName}\n`;
                    botReplyText += `🏥 <b>SPECIALIZED VIBHAAG:</b> <u>${docDept}</u>\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `💚 <b><u>Get Well Soon!</u></b> Kripya koi laparwahi na karein aur jald se jald hospital desk se checkup schedule karein. Interactive medical loop framework closed.`;
                } else {
                    botReplyText = `🏥 MEDIBUDDY TOP SPECIALIST RECOMMENDATION\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `Analyzing your dynamic health conditions, we highly advise visiting the most qualified medical expert unit recommended below:\n\n`;
                    botReplyText += `👨‍⚕️ <b>TOP CONSULTING DOCTOR</b>: ${docName}\n`;
                    botReplyText += `🏥 <b>RECOMMENDED SPECIALTY UNIT:</b> <u>${docDept}</u>\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `💚 <b><u>Get Well Soon!</u></b> Please do not delay your visit and consult the recommended clinical desk counter as soon as possible. Consultation loop safely closed.`;
                }
            } else {
                if (isHinglish) {
                    botReplyText = `🏥 MEDIBUDDY WELLNESS TERMINAL\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `Thik hai. Lekin dhyan rakhein, symptoms critical lag rahe hain. Agar medical urgency badhe toh bina kisi remedies ke direct checkup karwayein.\n\n`;
                    botReplyText += `💚 Get Well Soon! Stay safe, stay hydrated, and visit a doctor immediately. Assessment closed.`;
                } else {
                    botReplyText = `🏥 MEDIBUDDY WELLNESS TERMINAL\n`;
                    botReplyText += `----------------------------------------\n`;
                    botReplyText += `Alright. Please remember that your matching conditions look concerning. If your comfort level drops, proceed to an emergency clinic counter directly without home alternatives.\n\n`;
                    botReplyText += `💚 Get Well Soon! Stay safe, stay hydrated, and take adequate rest. Assessment workflow closed.`;
                }
            }
        } else {
            nextStage = "STAGE_END";
            botReplyText = isHinglish
                ? "😊 MediBuddy active dynamic loops completed. Safe rules suggest complete rest. Type 'Hi' to trigger a fresh cycle."
                : "😊 MediBuddy active diagnostic cycle is completed for this track. Safe steps suggest proper rest. Type 'Hello' to restart.";
        }

        // ==========================================
        // 3. STORAGE UPDATE SEQUENCES
        // ==========================================
        const userMsgObj = { role: "user", text: message };
        const botMsgObj = { 
            role: "bot", 
            text: botReplyText,
            contextDisease: problem,
            contextStage: nextStage
        };

        if (currentChat) {
            currentChat.messages.push(userMsgObj, botMsgObj);
            await currentChat.save();
        } else {
            currentChat = new Chat({
                title: isHinglish ? (fNodeHin.title || fNodeEng.title) : fNodeEng.title,
                messages: [userMsgObj, botMsgObj]
            });
            await currentChat.save();
        }

        const latestHistory = await Chat.find().sort({ updatedAt: -1 }).select("_id title updatedAt");

        return res.json({
            success: true,
            sessionId: currentChat._id,
            problem,
            reply: botReplyText,
            history: latestHistory
        });

    } catch (err) {
        console.error("Error in chatController:", err);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

exports.getUserChats = async (req, res) => {
    try {
        const history = await Chat.find().sort({ updatedAt: -1 }).select("_id title updatedAt");
        return res.json({ success: true, history });
    } catch (err) { res.status(500).json({ success: false }); }
};

exports.getSessionMessages = async (req, res) => {
    try {
        const chat = await Chat.findById(req.params.sessionId);
        return res.json({ success: true, messages: chat?.messages || [] });
    } catch (err) { res.status(500).json({ success: false }); }
};

exports.deleteChatSession = async (req, res) => {
    try {
        await Chat.findByIdAndDelete(req.params.sessionId);
        return res.json({ success: true });
    } catch (err) { res.status(500).json({ success: false }); }
};