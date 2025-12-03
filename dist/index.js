"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamsBot = void 0;
const botbuilder_1 = require("botbuilder");
const card_1 = require("./card");
class TeamsBot extends botbuilder_1.ActivityHandler {
    constructor() {
        super();
        this.onMessage(async (context) => {
            await context.sendActivity("Usa la extensión y ejecuta el comando **Meeting Info**.");
        });
        this.onInvokeActivity = async (context) => {
            const name = context.activity.name;
            const value = context.activity.value || {};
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
                const card = (0, card_1.fillMeetingInfoCard)(card_1.meetingInfoCardTemplate, payload);
                return {
                    status: 200,
                    body: {
                        composeExtension: {
                            type: "result",
                            attachmentLayout: "list",
                            attachments: [{ contentType: "application/vnd.microsoft.card.adaptive", content: card }]
                        }
                    }
                };
            }
            return { status: 200 };
        };
    }
}
exports.TeamsBot = TeamsBot;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi9zcmMvaW5kZXgudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQ0EsMkNBQTBFO0FBQzFFLGlDQUFzRTtBQUV0RSxNQUFhLFFBQVMsU0FBUSw0QkFBZTtJQUMzQztRQUNFLEtBQUssRUFBRSxDQUFDO1FBRVIsSUFBSSxDQUFDLFNBQVMsQ0FBQyxLQUFLLEVBQUUsT0FBb0IsRUFBaUIsRUFBRTtZQUMzRCxNQUFNLE9BQU8sQ0FBQyxZQUFZLENBQUMseURBQXlELENBQUMsQ0FBQztRQUN4RixDQUFDLENBQUMsQ0FBQztRQUVILElBQUksQ0FBQyxnQkFBZ0IsR0FBRyxLQUFLLEVBQUUsT0FBb0IsRUFBMkIsRUFBRTtZQUM5RSxNQUFNLElBQUksR0FBRyxPQUFPLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQztZQUNuQyxNQUFNLEtBQUssR0FBRyxPQUFPLENBQUMsUUFBUSxDQUFDLEtBQUssSUFBSSxFQUFFLENBQUM7WUFFM0MsSUFBSSxJQUFJLEtBQUssd0JBQXdCLElBQUksS0FBSyxDQUFDLFNBQVMsS0FBSyxjQUFjLEVBQUUsQ0FBQztnQkFDNUUsTUFBTSxPQUFPLEdBQUc7b0JBQ2QsU0FBUyxFQUFFLGlCQUFpQjtvQkFDNUIsVUFBVSxFQUFFLGdEQUFnRDtvQkFDNUQsTUFBTSxFQUFFLE9BQU8sQ0FBQyxRQUFRLENBQUMsWUFBWSxFQUFFLEVBQUU7b0JBQ3pDLFlBQVksRUFBRTt3QkFDWixFQUFFLFdBQVcsRUFBRSxZQUFZLEVBQUUsTUFBTSxFQUFFLFVBQVUsRUFBRTt3QkFDakQsRUFBRSxXQUFXLEVBQUUsbUJBQW1CLEVBQUUsTUFBTSxFQUFFLFVBQVUsRUFBRTtxQkFDekQ7aUJBQ0YsQ0FBQztnQkFFRixNQUFNLE9BQU8sQ0FBQyxZQUFZLENBQUMsOEZBQThGLENBQUMsQ0FBQztnQkFFM0gsTUFBTSxJQUFJLEdBQUcsSUFBQSwwQkFBbUIsRUFBQyw4QkFBdUIsRUFBRSxPQUFPLENBQUMsQ0FBQztnQkFDbkUsT0FBTztvQkFDTCxNQUFNLEVBQUUsR0FBRztvQkFDWCxJQUFJLEVBQUU7d0JBQ0osZ0JBQWdCLEVBQUU7NEJBQ2hCLElBQUksRUFBRSxRQUFROzRCQUNkLGdCQUFnQixFQUFFLE1BQU07NEJBQ3hCLFdBQVcsRUFBRSxDQUFDLEVBQUUsV0FBVyxFQUFFLHlDQUF5QyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsQ0FBQzt5QkFDekY7cUJBQ0Y7aUJBQ0YsQ0FBQztZQUNKLENBQUM7WUFFRCxPQUFPLEVBQUUsTUFBTSxFQUFFLEdBQUcsRUFBRSxDQUFDO1FBQ3pCLENBQUMsQ0FBQztJQUNKLENBQUM7Q0FDRjtBQXpDRCw0QkF5Q0MifQ==