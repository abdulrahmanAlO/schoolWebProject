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
      return json ({ message: 'Teacher login successful' },{status:200});
    } else {
      return json({ message: 'Invalid teacher credentials' },{status:401});
    
    }
  
};






