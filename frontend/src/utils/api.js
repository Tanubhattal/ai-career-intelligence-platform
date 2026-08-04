import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('mindseren_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Mock Fallback Generators for immediate preview capability
export const mockData = {
  dashboard: {
    user_name: "Alex Johnson",
    mood_score: 8,
    stress_score: 24.0,
    wellness_score: 86.5,
    mindfulness_minutes: 65,
    meditation_streak: 5,
    sleep_hours: 7.5,
    weekly_improvement: "+14.2%",
    productivity_score: 92,
    focus_level: 88,
    level: 3,
    xp_points: 380,
    ai_suggestions: [
      "Your stress score decreased by 12% following your 10-minute Ocean Soundscape session.",
      "Target a 10:30 PM wind-down schedule tonight to maintain your peak focus score.",
      "Box Breathing technique is recommended before your upcoming work block."
    ]
  },
  recommendations: {
    meditation_plan: {
      title: "Deep Stress Relief & Tension Release",
      duration: "10 mins",
      category: "Stress Relief",
      recommended_time: "Evening",
      description: "Guided body scan and progressive muscle relaxation to rapidly soothe nervous system hyperarousal."
    },
    breathing_exercise: {
      name: "4-7-8 Parasympathetic Reset",
      pattern: "Inhale 4s ➔ Hold 7s ➔ Exhale 8s",
      cycles: 4,
      target: "Vagus Nerve Activation",
      instructions: "Inhale quietly through nose for 4s, hold breath for 7s, exhale completely through mouth with a gentle whoosh for 8s."
    },
    music_recommendations: [
      { title: "Ocean Waves & 432Hz Calm", category: "Ocean Sounds", vibe: "Deep Healing" },
      { title: "Forest Rain & Gentle Pines", category: "Rain Sounds", vibe: "Stress Reduction" },
      { title: "Cosmic Binaural Theta Beats", category: "Soundscapes", vibe: "Meditative State" }
    ],
    daily_routine: [
      { time: "07:30 AM", activity: "Morning 10-min Mindfulness Meditation & Water", icon: "🌅" },
      { time: "01:00 PM", activity: "Post-Lunch 5-min Box Breathing & Mindful Walk", icon: "☀️" },
      { time: "06:30 PM", activity: "Work Disconnect & 15-min Digital Detox", icon: "🌆" },
      { time: "10:00 PM", activity: "Dim Lights, Journaling & Soothing Rain Soundscape", icon: "🌙" }
    ],
    focus_exercise: {
      technique: "Pomodoro Flow & 528Hz Clarity Tone",
      work_interval: "25 mins focus, 5 mins mindful break",
      micro_break_prompt: "Step away from screen, roll shoulders 3 times, take 3 deep belly breaths."
    },
    sleep_improvement_plan: {
      bedtime_target: "10:30 PM",
      recommended_sleep_hours: 8.0,
      wind_down_ritual: "No screens 45 mins before bed, sip warm chamomile tea, play 15-min sleep meditation.",
      sleep_environment_tip: "Keep room temperature around 18-20°C with total dark curtains."
    },
    hydration_reminder: {
      daily_target_liters: 2.5,
      reminder_interval: "Every 90 minutes",
      smart_tip: "Drinking a glass of water when feeling fatigue instantly boosts cognitive alertness."
    },
    digital_detox_plan: {
      window: "09:00 PM to 07:00 AM",
      action: "Enable Blue Light Filter & Night Mode on all screens.",
      rule: "Keep phone out of reach from bed."
    },
    mindfulness_activities: [
      { name: "5-4-3-2-1 Sensory Grounding", desc: "Acknowledge 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste." },
      { name: "Gratitude Anchor", desc: "Note down 3 specific small moments today that brought you peace or a smile." }
    ],
    yoga_recommendations: [
      { pose: "Child's Pose (Balasana)", benefit: "Releases spinal tension and calms overactive thoughts", duration: "3 mins" },
      { pose: "Legs-Up-The-Wall (Viparita Karani)", benefit: "Lowers heart rate and promotes venous return for restful sleep", duration: "5 mins" }
    ]
  }
};
