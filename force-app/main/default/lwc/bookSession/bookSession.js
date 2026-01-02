import { LightningElement, track, wire } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import SPEAKER_SELECTED_CHANNEL from '@salesforce/messageChannel/SpeakerSelected__c';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class BookSession extends LightningElement {
    @track speaker = null;
    @track selectedDate = '';
    @track canBook = false;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        subscribe(this.messageContext, SPEAKER_SELECTED_CHANNEL, (message) => {
            this.speaker = {
                Id: message.speakerId,
                Name: message.speakerName,
                Bio__c: 'Expert in Lightning Web Components',
                Speciality__c: 'LWC'
            };
            this.selectedDate = '';
            this.canBook = false;
        });
    }

    handleDateChange(event) {
        this.selectedDate = event.target.value;
        // Simulate availability check
        const today = new Date().toISOString().split('T')[0];
        if (this.selectedDate <= today) {
            this.canBook = false;
            this.showToast('Error', 'Date must be in the future', 'error');
        } else {
            // Here you would call Apex to check existing assignments
            this.canBook = true;
        }
    }

    handleCreateAssignment() {
        if (!this.canBook || !this.selectedDate) return;

        // Simulate record creation
        this.showToast('Success', `Session booked for ${this.speaker.Name} on ${this.selectedDate}`, 'success');

        // Reset
        this.selectedDate = '';
        this.canBook = false;
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}
