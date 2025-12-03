
// src/card.ts
export const meetingInfoCardTemplate = {
  $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
  type: "AdaptiveCard",
  version: "1.5",
  body: [
    { type: "TextBlock", text: "Datos de la reunión", weight: "bolder", size: "medium" },
    {
      type: "FactSet",
      facts: [
        { title: "MeetingId", value: "${meetingId}" },
        { title: "Join URL", value: "${joinWebUrl}" },
        { title: "ChatId", value: "${chatId}" }
      ]
    },
    {
      type: "Container",
      id: "participantsContainer",
      items: [
        { type: "TextBlock", text: "Participantes:", weight: "bolder" }
      ]
    }
  ],
  actions: [
    { type: "Action.OpenUrl", title: "Unirse a la reunión", url: "${joinWebUrl}" }
  ]
};

// Relleno muy simple sin usar adaptive card templating engine:
// reemplaza ${meetingId}, ${joinWebUrl}, ${chatId} y añade los participantes.
export function fillMeetingInfoCard(
  template: any,
  data: { meetingId?: string; joinWebUrl?: string; chatId?: string; participants: { displayName: string; userId: string }[] }
) {
  const text = JSON.stringify(template)
    .replace(/\$\{meetingId\}/g, data.meetingId ?? "")
    .replace(/\$\{joinWebUrl\}/g, data.joinWebUrl ?? "")
    .replace(/\$\{chatId\}/g, data.chatId ?? "");
  const card = JSON.parse(text);

  const participantBlocks = data.participants.map(p => ({
    type: "TextBlock",
    text: `• ${p.displayName} (${p.userId})`,
    wrap: true
  }));

  const idx = card.body.findIndex((el: any) => el.id === "participantsContainer");
  if (idx >= 0) {
    card.body[idx].items.push(...participantBlocks);
  } else {
    card.body.push(
      { type: "TextBlock", text: "Participantes:", weight: "bolder" },
      ...participantBlocks
    );
  }

  return card;
}
