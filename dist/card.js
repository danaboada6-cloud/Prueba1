"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.meetingInfoCardTemplate = void 0;
exports.fillMeetingInfoCard = fillMeetingInfoCard;
// src/card.ts
exports.meetingInfoCardTemplate = {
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
function fillMeetingInfoCard(template, data) {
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
    const idx = card.body.findIndex((el) => el.id === "participantsContainer");
    if (idx >= 0) {
        card.body[idx].items.push(...participantBlocks);
    }
    else {
        card.body.push({ type: "TextBlock", text: "Participantes:", weight: "bolder" }, ...participantBlocks);
    }
    return card;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2FyZC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uL3NyYy9jYXJkLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQStCQSxrREEyQkM7QUF6REQsY0FBYztBQUNELFFBQUEsdUJBQXVCLEdBQUc7SUFDckMsT0FBTyxFQUFFLG9EQUFvRDtJQUM3RCxJQUFJLEVBQUUsY0FBYztJQUNwQixPQUFPLEVBQUUsS0FBSztJQUNkLElBQUksRUFBRTtRQUNKLEVBQUUsSUFBSSxFQUFFLFdBQVcsRUFBRSxJQUFJLEVBQUUscUJBQXFCLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsUUFBUSxFQUFFO1FBQ3BGO1lBQ0UsSUFBSSxFQUFFLFNBQVM7WUFDZixLQUFLLEVBQUU7Z0JBQ0wsRUFBRSxLQUFLLEVBQUUsV0FBVyxFQUFFLEtBQUssRUFBRSxjQUFjLEVBQUU7Z0JBQzdDLEVBQUUsS0FBSyxFQUFFLFVBQVUsRUFBRSxLQUFLLEVBQUUsZUFBZSxFQUFFO2dCQUM3QyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsS0FBSyxFQUFFLFdBQVcsRUFBRTthQUN4QztTQUNGO1FBQ0Q7WUFDRSxJQUFJLEVBQUUsV0FBVztZQUNqQixFQUFFLEVBQUUsdUJBQXVCO1lBQzNCLEtBQUssRUFBRTtnQkFDTCxFQUFFLElBQUksRUFBRSxXQUFXLEVBQUUsSUFBSSxFQUFFLGdCQUFnQixFQUFFLE1BQU0sRUFBRSxRQUFRLEVBQUU7YUFDaEU7U0FDRjtLQUNGO0lBQ0QsT0FBTyxFQUFFO1FBQ1AsRUFBRSxJQUFJLEVBQUUsZ0JBQWdCLEVBQUUsS0FBSyxFQUFFLHFCQUFxQixFQUFFLEdBQUcsRUFBRSxlQUFlLEVBQUU7S0FDL0U7Q0FDRixDQUFDO0FBRUYsK0RBQStEO0FBQy9ELDhFQUE4RTtBQUM5RSxTQUFnQixtQkFBbUIsQ0FDakMsUUFBYSxFQUNiLElBQTJIO0lBRTNILE1BQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDO1NBQ2xDLE9BQU8sQ0FBQyxrQkFBa0IsRUFBRSxJQUFJLENBQUMsU0FBUyxJQUFJLEVBQUUsQ0FBQztTQUNqRCxPQUFPLENBQUMsbUJBQW1CLEVBQUUsSUFBSSxDQUFDLFVBQVUsSUFBSSxFQUFFLENBQUM7U0FDbkQsT0FBTyxDQUFDLGVBQWUsRUFBRSxJQUFJLENBQUMsTUFBTSxJQUFJLEVBQUUsQ0FBQyxDQUFDO0lBQy9DLE1BQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLENBQUM7SUFFOUIsTUFBTSxpQkFBaUIsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDcEQsSUFBSSxFQUFFLFdBQVc7UUFDakIsSUFBSSxFQUFFLEtBQUssQ0FBQyxDQUFDLFdBQVcsS0FBSyxDQUFDLENBQUMsTUFBTSxHQUFHO1FBQ3hDLElBQUksRUFBRSxJQUFJO0tBQ1gsQ0FBQyxDQUFDLENBQUM7SUFFSixNQUFNLEdBQUcsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDLEVBQU8sRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsS0FBSyx1QkFBdUIsQ0FBQyxDQUFDO0lBQ2hGLElBQUksR0FBRyxJQUFJLENBQUMsRUFBRSxDQUFDO1FBQ2IsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEdBQUcsaUJBQWlCLENBQUMsQ0FBQztJQUNsRCxDQUFDO1NBQU0sQ0FBQztRQUNOLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUNaLEVBQUUsSUFBSSxFQUFFLFdBQVcsRUFBRSxJQUFJLEVBQUUsZ0JBQWdCLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxFQUMvRCxHQUFHLGlCQUFpQixDQUNyQixDQUFDO0lBQ0osQ0FBQztJQUVELE9BQU8sSUFBSSxDQUFDO0FBQ2QsQ0FBQyJ9