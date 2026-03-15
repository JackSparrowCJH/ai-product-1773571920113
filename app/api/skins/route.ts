const skins = [
  {
    id: "classic",
    name: "经典木鱼",
    description: "传统寺庙木鱼",
    emoji: "🪵",
    color: "#8B4513",
    bgColor: "#FFF8DC",
    soundFreq: 220,
    soundType: "sine"
  },
  {
    id: "cyber",
    name: "赛博朋克",
    description: "霓虹灯光电子木鱼",
    emoji: "🔮",
    color: "#00FFFF",
    bgColor: "#0a0a2e",
    soundFreq: 440,
    soundType: "square"
  },
  {
    id: "golden",
    name: "黄金圣鱼",
    description: "镶金镀宝功德无量",
    emoji: "✨",
    color: "#FFD700",
    bgColor: "#1a0a00",
    soundFreq: 330,
    soundType: "triangle"
  }
];

export async function GET() {
  return Response.json({ skins });
}
