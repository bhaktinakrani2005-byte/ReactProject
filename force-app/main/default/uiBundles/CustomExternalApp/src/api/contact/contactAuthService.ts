import { createDataSDK } from '@salesforce/sdk-data';
// import VALIDATE_CONTACT_EMAIL_QUERY from './query/validateContactEmail.graphql?raw';
// import type { ValidateContactEmailQuery, ValidateContactEmailQueryVariables } from '../graphql-operations-types';

export async function validateContactEmail(email: string): Promise<{
  isValid: boolean;
  contactId?: string;
  contactName?: string;
}> {
  try {
    const sdk = await createDataSDK();

    if (!sdk || !sdk.graphql) {
      return { isValid: false };
    }

    const result = await sdk.graphql(`
      query {
        uiapi {
          query {
            Contact(where: { Email: { eq: "${email}" } }) {
              edges {
                node {
                  Id
                  Name { value }
                }
              }
            }
          }
        }
      }
    `) as any;

    const contacts = result?.data?.uiapi?.query?.Contact?.edges || [];

    if (contacts.length > 0) {
      const contact = contacts[0].node;

      return {
        isValid: true,
        contactId: contact.Id,
        contactName: contact.Name?.value || ''
      };
    }

    return { isValid: false };

  } catch (error) {
    console.error('Error validating contact email:', error);
    return { isValid: false };
  }
}