import { StudentID, Course, Transcript, GradeResponse, StudentResponse } from './types';
import { remoteGet, remoteDelete, remotePost } from './remote_service';

export async function addStudent(studentName: string): Promise<StudentResponse> {
    return remotePost('/transcripts', { name: studentName });
}

export async function getStudentIDs(studentName: string): Promise<StudentID[]> {
    return remoteGet(`/studentids?name=${studentName}`);
}

export async function addGrade(studentID: StudentID, course: Course, grade: number): Promise<void> {
    return remotePost(`/transcripts/${studentID}/${course}`, { grade: grade });
}

export async function getTranscript(studentID: StudentID): Promise<Transcript> {
    return remoteGet(`/transcripts/${studentID}`);
}

export async function getGrade(studentID: StudentID, course: Course): Promise<GradeResponse> {
    return remoteGet(`/transcripts/${studentID}/${course}`);
}

export async function getAllTranscripts(): Promise<Transcript[]> {
    return remoteGet('/transcripts');
}

export async function deleteStudent(studentID: StudentID): Promise<void> {
    return remoteDelete(`/transcripts/${studentID}`);
}