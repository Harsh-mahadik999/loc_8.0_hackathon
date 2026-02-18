const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ===== AI CHATBOT API =====
const botKnowledge = {
    greetings: ['hello', 'hi', 'namaste', 'hey'],
    food: ['food', 'eat', 'diet', 'nutrition', 'meal'],
    tired: ['tired', 'fatigue', 'exhausted', 'energy'],
    sleep: ['sleep', 'rest', 'insomnia', 'night'],
    doctor: ['doctor', 'hospital', 'emergency', 'pain', 'bleeding'],
    exercise: ['exercise', 'yoga', 'walk', 'workout', 'activity'],
    medicine: ['medicine', 'tablet', 'vitamin', 'supplement', 'folic'],
    mental: ['stress', 'anxiety', 'depression', 'mental', 'mood', 'sad'],
};

const responses = {
    greetings: 'Namaste! 🌸 I am Dr. Yantreshwar, your trusted maternity companion. I am here to support you through every step of your beautiful journey. How can I help you today?',
    food: '🥗 Nutrition during pregnancy is vital! Focus on:\n• Iron-rich foods: lentils, spinach, beans\n• Calcium: milk, curd, paneer\n• Folate: oranges, bananas, green leafy veggies\n• Protein: eggs, dal, nuts\n• Stay hydrated with 8-10 glasses of water\nAvoid raw fish, unpasteurized dairy, and excess caffeine.',
    tired: '😴 Fatigue is very common, especially in the first and third trimesters. Your body is doing incredible work!\n• Rest whenever you feel the need\n• Short naps (20-30 mins) are beneficial\n• Eat iron-rich foods to combat anemia\n• Light walks can boost energy\n• If fatigue is severe, please consult your doctor.',
    sleep: '🌙 Better sleep tips for pregnancy:\n• Sleep on your left side — best for blood flow to baby\n• Use a pregnancy pillow for support\n• Avoid screens 1 hour before bed\n• Light stretching or prenatal yoga helps\n• Keep bedroom cool, dark, and quiet\n• Avoid heavy meals close to bedtime.',
    doctor: '🏥 Please seek immediate medical attention if you experience:\n• Heavy bleeding or unusual discharge\n• Severe abdominal or pelvic pain\n• High fever (above 101°F / 38.3°C)\n• Reduced or absent fetal movement\n• Severe headaches or vision changes\n• Swelling in face, hands, or feet\n\nAlways trust your instincts. Your health and baby\'s health come first! 💕',
    exercise: '🧘 Safe exercises during pregnancy:\n• Prenatal yoga — excellent for flexibility and breathing\n• Walking — 20-30 mins daily is ideal\n• Swimming — gentle on joints\n• Pelvic floor exercises (Kegels)\n• Light stretching\n\nAvoid high-impact sports, heavy lifting, and exercises lying flat on your back after the first trimester.',
    medicine: '💊 Common supplements during pregnancy:\n• Folic acid — crucial for neural tube development\n• Iron — prevents anemia\n• Calcium + Vitamin D — for bone development\n• Omega-3 — for brain development\n\n⚠️ Always take medicines only as prescribed by your doctor. Never self-medicate during pregnancy.',
    mental: '💜 Your mental health matters just as much as physical health!\n• Talk to someone you trust — partner, family, or friend\n• Practice mindfulness and deep breathing\n• Join a prenatal support group\n• Gentle yoga and meditation help\n• If feelings of sadness persist, please speak to your doctor\n\nYou are not alone. GarbhSakhi is always here for you. 🌸',
    default: '🌸 Thank you for reaching out! I\'m here to support your pregnancy journey with guidance on nutrition, health, and wellness. For specific medical concerns, please always consult your healthcare provider. Is there anything specific I can help you with today?'
};

app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message required' });

    const lower = message.toLowerCase();
    let responseKey = 'default';

    for (const [key, keywords] of Object.entries(botKnowledge)) {
        if (keywords.some(kw => lower.includes(kw))) {
            responseKey = key;
            break;
        }
    }

    // Simulate slight delay for realism
    setTimeout(() => {
        res.json({
            response: responses[responseKey],
            timestamp: new Date().toISOString(),
            doctor: 'Dr. Yantreshwar'
        });
    }, 500);
});

// ===== HEALTH CHECK =====
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        app: 'GarbhSakhi',
        version: '1.0.0',
        message: 'Caring for Mothers, Supporting Life 🌸',
        timestamp: new Date().toISOString()
    });
});

// ===== REMINDERS API =====
const reminders = [];

app.get('/api/reminders', (req, res) => {
    res.json({ reminders, count: reminders.length });
});

app.post('/api/reminders', (req, res) => {
    const { title, type, time, date } = req.body;
    if (!title || !type) return res.status(400).json({ error: 'Title and type required' });

    const reminder = {
        id: Date.now().toString(),
        title,
        type, // medicine | appointment | test
        time: time || '09:00',
        date: date || new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString()
    };
    reminders.push(reminder);
    res.status(201).json({ message: 'Reminder created', reminder });
});

app.delete('/api/reminders/:id', (req, res) => {
    const idx = reminders.findIndex(r => r.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Reminder not found' });
    reminders.splice(idx, 1);
    res.json({ message: 'Reminder deleted' });
});

// ===== EMERGENCY HOSPITALS API (Demo Data) =====
app.get('/api/hospitals', (req, res) => {
    const hospitals = [
        { id: 1, name: 'City Maternity Hospital', distance: '0.8 km', phone: '+91-9876543210', address: 'MG Road, City Center', rating: 4.8, emergency: true },
        { id: 2, name: 'Apollo Women\'s Clinic', distance: '1.2 km', phone: '+91-9876543211', address: 'Park Street, Sector 5', rating: 4.9, emergency: true },
        { id: 3, name: 'Sunrise Healthcare', distance: '2.1 km', phone: '+91-9876543212', address: 'Lake View Road', rating: 4.6, emergency: false },
        { id: 4, name: 'Rainbow Maternity Center', distance: '3.4 km', phone: '+91-9876543213', address: 'Civil Lines, Block A', rating: 4.7, emergency: true },
    ];
    res.json({ hospitals, count: hospitals.length, location: 'Demo Location' });
});

// ===== SERVE INDEX.HTML =====
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ===== START SERVER =====
app.listen(PORT, () => {
    console.log('\n🌸 ================================');
    console.log('   GarbhSakhi Server Running!');
    console.log('🌸 ================================');
    console.log(`\n🚀 Open: http://localhost:${PORT}`);
    console.log(`💬 Chat API: http://localhost:${PORT}/api/chat`);
    console.log(`🏥 Hospitals: http://localhost:${PORT}/api/hospitals`);
    console.log(`⏰ Reminders: http://localhost:${PORT}/api/reminders`);
    console.log('\n👩‍⚕️ Caring for Mothers, Supporting Life.\n');
});
