import {
  getStudentStatusLabel,
  getStudentStatusLabelSafe,
} from './getStudentStatusLabel.js';
interface Student {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

function formatStudent(student: Student): string {
  return `${student.id} - ${student.name} (${student.status})`;
}
/*Identifies if data provided is actually valid*/
function isStudent(data: unknown): data is Student {
  if (typeof data !== 'object' || data === null) return false;
  const obj = data as Record<string, unknown>;
  return (
    typeof obj.id === 'number' &&
    typeof obj.name === 'string' &&
    typeof obj.email === 'string' &&
    (obj.status === 'active' || obj.status === 'inactive')
  );
}
const sampleStudent: Student = {
  id: 1,
  name: 'Handler Walter',
  email: 'HandlerWalter@example.com',
  status: 'active',
};

console.log(formatStudent(sampleStudent));

// so this actually  creates a generic
// Without Generics: You would need to create separate interfaces for every single API endpoint:
//With Generics: You write one interface and reuse it everywhere:
//Yay it now looks like java

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

// type
// type StudentResponse = ApiResponse<Student>;
// type CourseResponse = ApiResponse<Course>;
// type UserListResponse = ApiResponse<User[]>;

// Demo:
//valid objecte
const validData: unknown = {
  id: 101,
  name: 'Alicia Keys',
  email: 'alice@example.net',
  status: 'active',
};
//invalide
const invalidId: unknown = {
  id: '102', // Error: should be number
  name: 'Bob Smith',
  email: 'bob@example.com',
  status: 'active',
};

const missingName: unknown = {
  id: 103,
  // name is missing
  email: 'charlie@example.com',
  status: 'inactive',
};

function validateDataifStudent(datum: unknown) {
  if (isStudent(datum)) {
    console.log(datum.name, 'is Valid');
  } else {
    console.log('Invalid Data!');

    if (typeof datum === 'object' && datum !== null && 'name' in datum) {
      const obj = datum as Record<string, unknown>;

      if (obj.name === undefined) {
        console.log('Name is missing!');
      } else {
        console.log(`Name exists but is invalid type: ${typeof obj.name}`);
      }
    } else {
      console.log('Data is not an object or has no name property.');
    }
  }
}

console.log('Valid Data Incoming:');
validateDataifStudent(validData);
console.log('Invalid Data Incoming:');
validateDataifStudent(invalidId);
console.log('Data with missing name incoming');
validateDataifStudent(missingName);

console.log('--- Student Status Label Tests ---');
console.log(getStudentStatusLabel('active')); // Active Student
console.log(getStudentStatusLabel('inactive')); // Inactive Student
console.log(getStudentStatusLabelSafe('Active')); // Active Student (case-insensitive)
console.log(getStudentStatusLabelSafe('pending')); // Unknown Status
console.log(getStudentStatusLabelSafe(42)); // Unknown Status
