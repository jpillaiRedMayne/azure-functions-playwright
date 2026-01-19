import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

export async function warrantycheckerfunction(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Http function processed request for url "${request.url}"`);

    const name = request.query.get('name') || await request.text() || 'world jayan';

    return { body: `Hello, ${name}!` };
};

app.http('warrantycheckerfunction', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: warrantycheckerfunction
});
