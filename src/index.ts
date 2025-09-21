import * as ds from './data_service';

class TranscriptManagerUI {
  private resultElement: HTMLElement;

  constructor() {
    this.resultElement = document.getElementById('resultContent') as HTMLElement;
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    document.getElementById('addStudentBtn')?.addEventListener('click', () => this.addStudent());
    document.getElementById('getStudentIDsBtn')?.addEventListener('click', () => this.getStudentIDs());
    document.getElementById('addGradeBtn')?.addEventListener('click', () => this.addGrade());
    document.getElementById('getTranscriptBtn')?.addEventListener('click', () => this.getTranscript());
    document.getElementById('getAllTranscriptsBtn')?.addEventListener('click', () => this.getAllTranscripts());
    document.getElementById('deleteStudentBtn')?.addEventListener('click', () => this.deleteStudent());
  }

  private displayResult(result: any): void {
    this.resultElement.textContent = JSON.stringify(result, null, 2);
  }

  private displayError(error: string): void {
    this.resultElement.textContent = `Error: ${error}`;
  }

  private async addStudent(): Promise<void> {
    try {
      const studentName = (document.getElementById('studentName') as HTMLInputElement).value;
      if (!studentName) throw new Error('Student name is required');

      const result = await ds.addStudent(studentName);
      this.displayResult(result);
    } catch (error) {
      this.displayError(error.message);
    }
  }

  private async getStudentIDs(): Promise<void> {
    try {
      const searchName = (document.getElementById('searchName') as HTMLInputElement).value;
      if (!searchName) throw new Error('Student name is required');

      const result = await ds.getStudentIDs(searchName);
      this.displayResult(result);
    } catch (error) {
      this.displayError(error.message);
    }
  }

  private async addGrade(): Promise<void> {
    try {
      const studentID = parseInt((document.getElementById('gradeStudentID') as HTMLInputElement).value);
      const course = (document.getElementById('gradeCourse') as HTMLInputElement).value;
      const grade = parseInt((document.getElementById('gradeValue') as HTMLInputElement).value);

      if (!studentID || !course || !grade) throw new Error('All fields are required');

      const result = await ds.addGrade(studentID, course, grade);
      this.displayResult(result);
    } catch (error) {
      this.displayError(error.message);
    }
  }

  private async getTranscript(): Promise<void> {
    try {
      const studentID = parseInt((document.getElementById('transcriptStudentID') as HTMLInputElement).value);
      if (!studentID) throw new Error('Student ID is required');

      const result = await ds.getTranscript(studentID);
      this.displayResult(result);
    } catch (error) {
      this.displayError(error.message);
    }
  }

  private async getAllTranscripts(): Promise<void> {
    try {
      const result = await ds.getAllTranscripts();
      this.displayResult(result);
    } catch (error) {
      this.displayError(error.message);
    }
  }

  private async deleteStudent(): Promise<void> {
    try {
      const studentID = parseInt((document.getElementById('deleteStudentID') as HTMLInputElement).value);
      if (!studentID) throw new Error('Student ID is required');

      await ds.deleteStudent(studentID);
      this.displayResult({ message: 'Student deleted successfully' });
    } catch (error) {
      this.displayError(error.message);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new TranscriptManagerUI();
});