import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Spinner } from '../components/ui/spinner';
import { getCasesByContact } from '../api/case/caseService';

interface CaseData {
  id: string;
  caseNumber: string;
  subject: string;
  description: string;
  status: string;
  priority: string;
  type: string;
  origin: string;
  createdDate: string;
  lastModifiedDate: string;
}

export default function MyCases() {
  const navigate = useNavigate();
  const [cases, setCases] = useState<CaseData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCases();
  }, []);

  const loadCases = async () => {
    setIsLoading(true);
    setError('');

    try {
      const contactId = sessionStorage.getItem('contactId');
      if (!contactId) {
        setError('No contact found. Please login again.');
        navigate('/contact-login');
        return;
      }

      const result = await getCasesByContact(contactId);

      if (result.success) {
        setCases(result.cases);
      } else {
        setError('Failed to load cases');
      }
    } catch (err) {
      console.error('Error loading cases:', err);
      setError('An error occurred while loading cases. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'destructive';
      case 'High':
        return 'default';
      case 'Medium':
        return 'secondary';
      case 'Low':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'New':
        return 'default';
      case 'Working':
        return 'secondary';
      case 'Escalated':
        return 'destructive';
      case 'Closed':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold">My Cases</CardTitle>
              <CardDescription>
                View all your support cases
              </CardDescription>
            </div>
            <Button onClick={() => navigate('/cases/create')}>
              Create New Case
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-800">
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Spinner className="h-8 w-8" />
              <span className="ml-2">Loading cases...</span>
            </div>
          ) : cases.length === 0 ? (
            <div className="py-12 text-center">
              <p className="mb-4 text-gray-500">You don't have any cases yet.</p>
              <Button onClick={() => navigate('/cases/create')}>
                Create Your First Case
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Case Number</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Origin</TableHead>
                    <TableHead>Created Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cases.map((caseItem) => (
                    <TableRow key={caseItem.id}>
                      <TableCell className="font-medium">
                        {caseItem.caseNumber}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {caseItem.subject}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(caseItem.status)}>
                          {caseItem.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPriorityBadgeVariant(caseItem.priority)}>
                          {caseItem.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>{caseItem.type}</TableCell>
                      <TableCell>{caseItem.origin}</TableCell>
                      <TableCell>{formatDate(caseItem.createdDate)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {!isLoading && cases.length > 0 && (
            <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
              <span>Total Cases: {cases.length}</span>
              <Button variant="outline" onClick={() => navigate('/cases/filter')}>
                Advanced Filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}