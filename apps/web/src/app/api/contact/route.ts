import submitMail from '@/app/_mail/server/submitMail';

export const POST = (request: Request) => submitMail(request, 'contact');
