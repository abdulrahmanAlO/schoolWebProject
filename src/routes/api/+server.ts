import type { RequestHandler } from "./$types";

console.log("hello bakcend");
export const GET: RequestHandler = async () => {
    console.log("backend");
    
    return new Response();
};