import { describe, it, expect,vi, afterEach } from 'vitest';


describe('testAsuite', () => {
   it('testA1', async () => {
      expect(2).toBe(2);
   });
});

//import { POST } from './src/routes/api/search/+server.ts'; // Passe den Pfad zu deinem Modul an
import { db } from './src/lib/server/db.ts'; // Prisma-Datenbank
//import { json } from '@sveltejs/kit';
import { POST } from './src/routes/api/login/+server.ts';
// Mock der Prisma-Datenbank
vi.mock('$lib/server/db', () => ({
  db: {
    string_content: {
      findMany: vi.fn()
    }
  }
}));

describe('Search Function Tests', () => {

  it('should return search results for a valid search value', async () => {
    // Mock-Daten für die Datenbankantwort
    const mockData = [
      {
        forSubject: { Grade: 'A', name: 'Math' },
        forAssignment: {
          Lesson: {
            Header: 'Algebra',
            Subject: { name: 'Math', Grade: 'A' }
          }
        }
      }
    ];

    // Setze das Mock-Ergebnis

    // Simuliere die Anfrage
    const request = { json: () => Promise.resolve('Math') };
    
    // Rufe die POST-Funktion auf
    const response = await POST({ request });
    const data = await response.json();

    // Überprüfe das Ergebnis
    expect(response.status).toBe(200);
    expect(data).toEqual([
      {
        lesson: {
          Header: 'Algebra',
          Subject: { name: 'Math', Grade: 'A' }
        },
        subject: { name: 'Math', Grade: 'A' },
        grade: 'A'
      }
    ]);
  });

  it('should return an empty result if no matching content is found', async () => {
    // Setze das Mock-Ergebnis für keinen Treffer

    // Simuliere die Anfrage
    const request = { json: () => Promise.resolve('Physics') };

    // Rufe die POST-Funktion auf
    const response = await POST({ request });
    const data = await response.json();

    // Überprüfe das Ergebnis
    expect(response.status).toBe(200);
    expect(data).toEqual([]);
  });

  it('should throw an error if the data is not correctly formatted', async () => {
    // Setze das Mock-Ergebnis für ein falsch formatiertes Element
    const mockData = [{ invalidField: 'someValue' }];


    // Simuliere die Anfrage
    const request = { json: () => Promise.resolve('Math') };

    // Führe die Funktion aus und erwarte einen Fehler
    await expect(async () => {
      await POST({ request });
    }).rejects.toThrow("Wasn't correctly formatted");
  });

  it('should return 400 if the search value is missing', async () => {
    // Setze die Anfrage mit leerem Wert
    const request = { json: () => Promise.resolve('') };

    // Rufe die POST-Funktion auf
    const response = await POST({ request });
    const data = await response.json();

    // Überprüfe, ob die Antwort korrekt ist
    expect(response.status).toBe(400);
    expect(data.message).toBe('Search value is required.');
  });
});



async function testLoginHandler() {
  const testCases = [
    {
      description: 'Test 1: Fehlende Eingabewerte',
      request: { username: '', password: '' },
      expectedStatus: 400,
      expectedMessage: 'Username and password are required.',
    },
    {
      description: 'Test 2: Korrekte Lehrer-Zugangsdaten',
      request: { username: 'teacher1', password: 'teacherpassword' },
      expectedStatus: 200,
      expectedMessage: 'teacher',
    },
    {
      description: 'Test 3: Korrekte Eltern-Zugangsdaten',
      request: { username: 'parent1', password: 'parentpassword' },
      expectedStatus: 200,
      expectedMessage: 'parent',
    },
    {
      description: 'Test 4: Ungültige Zugangsdaten',
      request: { username: 'wronguser', password: 'wrongpass' },
      expectedStatus: 401,
      expectedMessage: null,
    },
  ];

  for (const { description, request, expectedStatus, expectedMessage } of testCases) {
    const mockRequest = {
      json: async () => request,
    };

    const response: any = await POST({ request: mockRequest as any });

    const responseStatus = response.status;
    const responseBody = await response.json().catch(() => null);

    console.log(description);
    console.log('Erwarteter Status:', expectedStatus, '| Erhaltener Status:', responseStatus);
    if (responseBody) {
      console.log(
        'Erwartete Nachricht:',
        expectedMessage,
        '| Erhaltene Nachricht:',
        responseBody.message
      );
    } else {
      console.log('Antwort ist leer, wie erwartet.');
    }
    console.log('---');
  }
}

testLoginHandler();