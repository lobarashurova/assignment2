export type StudentID = number;
export type Student = { studentID: number, studentName: string };
export type Course = string;
export type CourseGrade = { course: Course, grade: number };
export type Transcript = { student: Student, grades: CourseGrade[] };

export type GradeResponse = {
    studentID: StudentID;
    course: Course;
    grade: number;
};

export type StudentResponse = {
    studentID: StudentID;
};