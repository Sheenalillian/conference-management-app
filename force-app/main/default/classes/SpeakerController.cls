public with sharing class SpeakerController {

    @AuraEnabled(cacheable=true)
    public static List<Speaker__c> searchSpeakers(String nameKey, String speciality) {
        String query = 'SELECT Id, Name, Email__c, Bio__c, Speciality__c FROM Speaker__c WHERE Id != null';

        if(String.isNotBlank(nameKey)) {
            query += ' AND Name LIKE \'%' + String.escapeSingleQuotes(nameKey) + '%\'';
        }

        if(String.isNotBlank(speciality)) {
            query += ' AND Speciality__c = :speciality';
        }

        return Database.query(query);
    }

    @AuraEnabled(cacheable=true)
    public static List<SpeakerAssignment__c> getAssignments(Id speakerId, Date selectedDate) {
        return [
            SELECT Id, Session__r.Session_Date__c
            FROM SpeakerAssignment__c
            WHERE Speaker__c = :speakerId
            AND Session__r.Session_Date__c = :selectedDate
        ];
    }

    @AuraEnabled
    public static void createAssignment(Id speakerId, Id sessionId) {
        SpeakerAssignment__c sa = new SpeakerAssignment__c(
            Speaker__c = speakerId,
            Session__c = sessionId
        );
        insert sa;
    }
}
