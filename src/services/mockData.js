// services/mockData.js
export const mockHealthData = {
  user: {
    name: "Alex Johnson",
    age: 42,
    healthScore: 78,
    lastCheckup: "2024-03-15"
  },
  
  metrics: {
    cholesterol: {
      current: {
        ldl: 135,
        hdl: 43,
        total: 205
      },
      history: [
        { date: '2023-10', ldl: 120, hdl: 45 },
        { date: '2024-01', ldl: 125, hdl: 46 },
        { date: '2024-04', ldl: 135, hdl: 43 }
      ],
      recommendation: "LDL levels are elevated. Consider dietary changes."
    },
    
    bloodPressure: {
      current: {
        systolic: 128,
        diastolic: 84
      },
      history: [
        { date: '2023-10', systolic: 120, diastolic: 80 },
        { date: '2024-01', systolic: 122, diastolic: 82 },
        { date: '2024-04', systolic: 128, diastolic: 84 }
      ]
    },
    
    bloodSugar: {
      current: {
        fasting: 102,
        hba1c: 5.8
      },
      status: "Pre-diabetic range"
    }
  },
  
  medications: [
    {
      name: "Atorvastatin",
      dosage: "20mg",
      frequency: "Once daily",
      lastTaken: "2024-04-15",
      nextDue: "2024-04-16"
    }
  ],
  
  upcomingAppointments: [
    {
      type: "Cardiologist",
      date: "2024-05-10",
      time: "10:30 AM",
      doctor: "Dr. Sarah Miller"
    }
  ]
};