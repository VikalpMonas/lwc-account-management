import { LightningElement, track } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';

export default class AccountManagement extends LightningElement {

    @track accounts = [];
    searchKey = '';

    connectedCallback() {
        this.loadAccounts();
    }

    handleSearchChange(event) {
        this.searchKey = event.target.value;
        this.loadAccounts();
    }

    loadAccounts() {
        getAccounts({ searchKey: this.searchKey })
            .then(result => {
                this.accounts = result;
            })
            .catch(error => {
                console.error(error);
            });
    }
}