public with sharing class AccountController {

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts(String searchKey) {

        String keyword = '%' + searchKey + '%';

        return [
            SELECT Id, Name, Industry, Phone
            FROM Account
            WHERE Name LIKE :keyword
            ORDER BY CreatedDate DESC
            LIMIT 10
        ];
    }
}