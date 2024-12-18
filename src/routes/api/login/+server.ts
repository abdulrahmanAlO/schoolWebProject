import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

export const POST: RequestHandler = async ({request}) => {
    
    const { username, password } = await request.json();
    
  
    // Validate input
    if (!username || !password) {
      return json({ message: 'Username and password are required.' }, {status:400});
    }
  
    // Validate teacher credentials
    if (username === 'teacher1' && password === 'teacherpassword') {
      return json ({ message: 'teacher' },{status:200});
    } else if (username === "parent1" && password === "parentpassword") {
      return json({ message: 'parent' },{status:200});
    } else {
      return new Response(null, {status: 401})
    }
  
};






