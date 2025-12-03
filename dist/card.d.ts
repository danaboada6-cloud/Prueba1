export declare const meetingInfoCardTemplate: {
    $schema: string;
    type: string;
    version: string;
    body: ({
        type: string;
        text: string;
        weight: string;
        size: string;
        facts?: undefined;
        id?: undefined;
        items?: undefined;
    } | {
        type: string;
        facts: {
            title: string;
            value: string;
        }[];
        text?: undefined;
        weight?: undefined;
        size?: undefined;
        id?: undefined;
        items?: undefined;
    } | {
        type: string;
        id: string;
        items: {
            type: string;
            text: string;
            weight: string;
        }[];
        text?: undefined;
        weight?: undefined;
        size?: undefined;
        facts?: undefined;
    })[];
    actions: {
        type: string;
        title: string;
        url: string;
    }[];
};
export declare function fillMeetingInfoCard(template: any, data: {
    meetingId?: string;
    joinWebUrl?: string;
    chatId?: string;
    participants: {
        displayName: string;
        userId: string;
    }[];
}): any;
