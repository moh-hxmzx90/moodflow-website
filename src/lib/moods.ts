export interface MoodItem {
  id: string;
  label: string;
  color: string;
  textOnFill: string;
  promptLine: string;
}

export const MOODS: MoodItem[] = [
  {
    id: "happy",
    label: "Happy",
    color: "#C89B61",
    textOnFill: "#2A1F1B",
    promptLine: "Hold on to this one. Write it down.",
  },
  {
    id: "excited",
    label: "Excited",
    color: "#CC9A5E",
    textOnFill: "#2A1F1B",
    promptLine: "Tell someone. Or keep it for later.",
  },
  {
    id: "loved",
    label: "Loved",
    color: "#C18A86",
    textOnFill: "#261B19",
    promptLine: "Keep this feeling somewhere safe.",
  },
  {
    id: "calm",
    label: "Calm",
    color: "#92977B",
    textOnFill: "#22201C",
    promptLine: "Notice this. It's yours.",
  },
  {
    id: "grateful",
    label: "Grateful",
    color: "#B79565",
    textOnFill: "#2A1F1B",
    promptLine: "Small things count. Save it.",
  },
  {
    id: "tired",
    label: "Tired",
    color: "#A49A8F",
    textOnFill: "#241E1B",
    promptLine: "That's okay. Put it down here.",
  },
  {
    id: "numb",
    label: "Numb",
    color: "#9B9288",
    textOnFill: "#241E1B",
    promptLine: "No explanation needed.",
  },
  {
    id: "anxious",
    label: "Anxious",
    color: "#B98265",
    textOnFill: "#241B17",
    promptLine: "Slow breath. Just name it.",
  },
  {
    id: "sad",
    label: "Sad",
    color: "#A78380",
    textOnFill: "#261B19",
    promptLine: "It can sit here for a while.",
  },
  {
    id: "lonely",
    label: "Lonely",
    color: "#A37F7C",
    textOnFill: "#261B19",
    promptLine: "You don't have to say more than that.",
  },
  {
    id: "angry",
    label: "Angry",
    color: "#B96E59",
    textOnFill: "#1F1613",
    promptLine: "Get it out. It stays private.",
  },
  {
    id: "broken",
    label: "Broken",
    color: "#A87878",
    textOnFill: "#231918",
    promptLine: "Write it, or just record your voice. It stays private.",
  },
];
