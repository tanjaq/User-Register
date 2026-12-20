const createApp = require('./app');
const request = require('supertest');
const validateUsername = require('./validation/validateUsername');
const validatePassword = require('./validation/validatePassword');
jest.mock('./validation/validateEmail', () => jest.fn((email) => {
  if (!email || typeof email !== 'string') return false;
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/i.test(email);
}));
const validateEmail = require('./validation/validateEmail');
const app = createApp(validateUsername, validatePassword, validateEmail);
const cases = [
  [
    "standard valid registration",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": "student@example.com"
    },
    true
  ],
  [
    "username exactly 6 characters",
    {
      "username": "Abc123",
      "password": "Strong123",
      "email": "student@example.com"
    },
    true
  ],
  [
    "username exactly 30 characters",
    {
      "username": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "password": "Strong123",
      "email": "student@example.com"
    },
    true
  ],
  [
    "username containing periods",
    {
      "username": "A.b.c.123",
      "password": "Strong123",
      "email": "student@example.com"
    },
    true
  ],
  [
    "password exactly 8 characters",
    {
      "username": "Student.123",
      "password": "Abcdef12",
      "email": "student@example.com"
    },
    true
  ],
  [
    "email with subdomain",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": "student@mail.example.org"
    },
    true
  ],
  [
    "username missing",
    {
      "password": "Strong123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "username empty",
    {
      "username": "",
      "password": "Strong123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "username too short",
    {
      "username": "Ab123",
      "password": "Strong123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "username too long",
    {
      "username": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "password": "Strong123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "username contains underscore",
    {
      "username": "Name_123",
      "password": "Strong123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "username contains a space",
    {
      "username": "Name 123",
      "password": "Strong123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "username is not a string",
    {
      "username": 123456,
      "password": "Strong123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password missing",
    {
      "username": "Student.123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password empty",
    {
      "username": "Student.123",
      "password": "",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password only 7 characters",
    {
      "username": "Student.123",
      "password": "Abcde12",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password has no uppercase letter",
    {
      "username": "Student.123",
      "password": "password123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password has no lowercase letter",
    {
      "username": "Student.123",
      "password": "PASSWORD123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password has no digit",
    {
      "username": "Student.123",
      "password": "PasswordOnly",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password contains a special character",
    {
      "username": "Student.123",
      "password": "Strong123!",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password contains a space",
    {
      "username": "Student.123",
      "password": "Strong 123",
      "email": "student@example.com"
    },
    false
  ],
  [
    "password is not a string",
    {
      "username": "Student.123",
      "password": 12345678,
      "email": "student@example.com"
    },
    false
  ],
  [
    "email missing",
    {
      "username": "Student.123",
      "password": "Strong123"
    },
    false
  ],
  [
    "email empty",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": ""
    },
    false
  ],
  [
    "email has no @",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": "student.example.com"
    },
    false
  ],
  [
    "email has no local part",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": "@example.com"
    },
    false
  ],
  [
    "email has no domain",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": "student@"
    },
    false
  ],
  [
    "email has no dot/extension",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": "student@example"
    },
    false
  ],
  [
    "email extension has one character",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": "student@example.c"
    },
    false
  ],
  [
    "email contains a space",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": "student @example.com"
    },
    false
  ],
  [
    "email is not a string",
    {
      "username": "Student.123",
      "password": "Strong123",
      "email": 12345
    },
    false
  ],
  [
    "all required fields missing",
    {},
    false
  ]
];
describe('POST /users - registration API', () => {
  test.each(cases)('%s', async (_title, body, valid) => {
    const response = await request(app).post('/users').send(body);
    expect(response.statusCode).toBe(valid ? 200 : 400);
    expect(response.headers['content-type']).toMatch(/application\\/json/);
    if (valid) {
      expect(response.body).toEqual({ userId: '1', message: 'Valid User' });
    } else {
      expect(response.body).toEqual({ error: 'Invalid User' });
      expect(response.body).not.toHaveProperty('userId');
    }
  });
});
