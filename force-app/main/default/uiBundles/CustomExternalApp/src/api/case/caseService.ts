import { createDataSDK } from '@salesforce/sdk-data';

// import CREATE_CASE_MUTATION from './mutation/createCase.graphql?raw';

export interface CreateCaseInput {
  subject: string;
  description: string;
  priority: string;
  status: string;
  type: string;
  origin: string;
  contactId: string;
}

export async function createCase(caseData: CreateCaseInput) {
 
  try {
    // Create Salesforce SDK instance
    const sdk = await createDataSDK();

    // Check SDK availability
    if (!sdk || !sdk.graphql) {
      throw new Error('Salesforce SDK not initialized');
    }
    
    // Use GraphQL mutation instead of fetch()
    const result = await sdk.graphql(`
      mutation {
        uiapi {
          CaseCreate(
            input: {
              Case: {
                Subject: "${caseData.subject}"
                Description: "${caseData.description}"
                Priority: "${caseData.priority}"
                Status: "${caseData.status}"
                Type: "${caseData.type}"
                Origin: "${caseData.origin}"
                ContactId: "${caseData.contactId}"
              }
            }
          ) {
            Record {
              Id
              CaseNumber {
                value
              }
            }
          }
        }
      }
    `) as any;

    console.log('FULL RESULT:',JSON.stringify(result, null, 2));

    const createdCase =
      result?.data?.uiapi?.CaseCreate?.Record;

    if (!createdCase?.Id) {
      throw new Error('Case creation failed');
    }

    return {
      success: true,
      caseId: createdCase.Id,
      caseNumber: createdCase.CaseNumber?.value
    };

  } catch (error) {
    console.error('Create Case Error:', error);

    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Error creating case'
    };
  }
}

export async function getCasesByContact(contactId: string) {
  try {
    const sdk = await createDataSDK();

    if (!sdk || !sdk.graphql) {
      return { success: false, cases: [] };
    }

    const result = await sdk.graphql(`
      query {
        uiapi {
          query {
            Case(where: { ContactId: { eq: "${contactId}" } }) {
              edges {
                node {
                  Id
                  CaseNumber { value }
                  Subject { value }
                  Status { value }
                  Priority { value }
                  Type {value}
                  Origin {value},
                  CreatedDate {value}
                }
              }
            }
          }
        }
      }
    `) as any;

    const edges = result?.data?.uiapi?.query?.Case?.edges || [];

    const cases = edges.map((e: any) => ({
      id: e.node.Id,
      caseNumber: e.node.CaseNumber?.value,
      subject: e.node.Subject?.value,
      status: e.node.Status?.value,
      priority: e.node.Priority?.value,
      type : e.node.Type?.value,
      origin : e.node.Origin?.value,
      createdDate : e.node.CreatedDate?.value
    }));

    return { success: true, cases };

  } catch (error) {
    console.error(error);
    return { success: false, cases: [] };
  }
}