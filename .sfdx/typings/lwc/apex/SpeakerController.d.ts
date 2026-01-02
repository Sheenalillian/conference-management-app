declare module "@salesforce/apex/SpeakerController.searchSpeakers" {
  export default function searchSpeakers(param: {nameKey: any, speciality: any}): Promise<any>;
}
declare module "@salesforce/apex/SpeakerController.getAssignments" {
  export default function getAssignments(param: {speakerId: any, selectedDate: any}): Promise<any>;
}
declare module "@salesforce/apex/SpeakerController.createAssignment" {
  export default function createAssignment(param: {speakerId: any, sessionId: any}): Promise<any>;
}
