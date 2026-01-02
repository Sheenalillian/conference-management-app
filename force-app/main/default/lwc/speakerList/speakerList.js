import { LightningElement, track, wire } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import SPEAKER_SELECTED_CHANNEL from '@salesforce/messageChannel/SpeakerSelected__c';

export default class SpeakerList extends LightningElement {
    @track speakers = [
        {
            Id: 'a00g5000004W',
            Name: 'John',
            Email__c: 'john26@example.com',
            Speciality__c: 'LWC',
            Bio__c: 'Expert in Lightning Web Components'
        }
    ];

    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Email', fieldName: 'Email__c' },
        { label: 'Speciality', fieldName: 'Speciality__c' },
        {
            type: 'button',
            typeAttributes: { label: 'Book Session', name: 'book', title: 'Book Session' }
        }
    ];

    @wire(MessageContext)
    messageContext;

    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;
        if (actionName === 'book') {
            const payload = {
                speakerId: row.Id,
                speakerName: row.Name
            };
            publish(this.messageContext, SPEAKER_SELECTED_CHANNEL, payload);
        }
    }
}
