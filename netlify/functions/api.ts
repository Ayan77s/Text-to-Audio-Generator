import serverless from "serverless-http";
import { app, setupApp } from "../../server/index";

// Initialize the app
let handler: any;

export const handler = async (event: any, context: any) => {
    if (!handler) {
        await setupApp();
        handler = serverless(app);
    }
    return handler(event, context);
};
