@RestResource(urlMapping='/createCase/*')
global with sharing class CaseController {
  @HttpPost
  global static String createCase() {
    RestRequest req = RestContext.request;
    String body = req.requestBody.toString();

    Map<String, Object> data = (Map<String, Object>) JSON.deserializeUntyped(
      body
    );

    Case newCase = new Case(
      Subject = (String) data.get('subject'),
      Description = (String) data.get('description'),
      Priority = (String) data.get('priority'),
      Status = (String) data.get('status'),
      Type = (String) data.get('type'),
      Origin = (String) data.get('origin'),
      ContactId = (String) data.get('contactId')
    );

    insert newCase;

    return newCase.Id;
  }
}
