
// src/TeamsBot.ts
import { ActivityHandler, TurnContext, InvokeResponse } from "botbuilder";
import { meetingInfoCardTemplate, fillMeetingInfoCard } from "./card";

export class TeamsBot extends ActivityHandler {
  constructor() {
    super();

    this.onMessage(async (context: TurnContext): Promise<void> => {
      await context.sendActivity("Usa la extensión y ejecuta el comando **Meeting Info**.");
    });

    this.onInvokeActivity = async (context: TurnContext): Promise<InvokeResponse> => {
      const name = context.activity.name;
      const value = (context.activity.value as any) || {};

      if (name === "composeExtension/query" && value.commandId === "meeting-info") {
        const payload = {
          meetingId: "fake-meeting-id",
          joinWebUrl: "https://teams.microsoft.com/l/meetup-join/fake",
          chatId: context.activity.conversation?.id,
          participants: [
            { displayName: "Dana Boada", userId: "user-123" },
            { displayName: "Edison De La Cruz", userId: "user-456" }
          ]
        };

        await context.sendActivity("📝 Hola, soy el asistente de la reunión. Gestionaré la grabación/transcripción para el acta.");

        const card = fillMeetingInfoCard(meetingInfoCardTemplate, payload);
        return {
          status: 200,
          body: {
            composeExtension: {
              type: "result",
              attachmentLayout: "list",
              attachments: [
                {
                  contentType: "application/vnd.microsoft.card.adaptive",
                  content: card
                }
              ]
            }
          }
        };
      }

      return { status: 200 };
    };
  }
}
