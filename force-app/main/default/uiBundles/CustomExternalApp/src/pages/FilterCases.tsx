import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Spinner } from '../components/ui/spinner';
import { Checkbox } from '../components/ui/checkbox';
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

export default function FilterCases() {
  const navigate = useNavigate();
  const [allCases, setAllCases] = useState<CaseData[]>([]);
  const [filteredCases, setFilteredCases] = useState<CaseData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Filter states
  const [subjectSearch, setSubjectSearch] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const statusOptions = ['New', 'Working', 'Escalated', 'Closed'];
  const priorityOptions = ['Low', 'Medium', 'High', 'Critical'];

  useEffect(() => {
    loadCases();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [allCases, subjectSearch, selectedStatuses, selectedPriorities, startDate, endDate]);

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
        setAllCases(result.cases);
        setFilteredCases(result.cases);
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

  const applyFilters = () => {
    let filtered = [...allCases];

    // Subject search filter
    if (subjectSearch.trim()) {
      filtered = filtered.filter(c =>
        c.subject.toLowerCase().includes(subjectSearch.toLowerCase())
      );
    }

    // Status filter
    if (selectedStatuses.length > 0) {
      filtered = filtered.filter(c => selectedStatuses.includes(c.status));
    }

    // Priority filter
    if (selectedPriorities.length > 0) {
      filtered = filtered.filter(c => selectedPriorities.includes(c.priority));
    }

    // Date range filter
    if (startDate) {
      filtered = filtered.filter(c => {
        const caseDate = new Date(c.createdDate);
        const start = new Date(startDate);
        return caseDate >= start;
      });
    }

    if (endDate) {
      filtered = filtered.filter(c => {
        const caseDate = new Date(c.createdDate);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999); // Include the entire end date
        return caseDate <= end;
      });
    }

    setFilteredCases(filtered);
  };

  const handleStatusToggle = (status: string) => {
    setSelectedStatuses(prev =>
      prev.includes(status)
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
  };

  const handlePriorityToggle = (priority: string) => {
    setSelectedPriorities(prev =>
      prev.includes(priority)
        ? prev.filter(p => p !== priority)
        : [...prev, priority]
    );
  };

  const clearFilters = () => {
    setSubjectSearch('');
    setSelectedStatuses([]);
    setSelectedPriorities([]);
    setStartDate('');
    setEndDate('');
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

  const hasActiveFilters = 
    subjectSearch.trim() !== '' ||
    selectedStatuses.length > 0 ||
    selectedPriorities.length > 0 ||
    startDate !== '' ||
    endDate !== '';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Filters Panel */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold">Filters</CardTitle>
              <CardDescription>
                Filter your cases
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Subject Search */}
              <div className="space-y-2">
                <Label htmlFor="subject-search">Search Subject</Label>
                <Input
                  id="subject-search"
                  type="text"
                  placeholder="Enter keywords..."
                  value={subjectSearch}
                  onChange={(e) => setSubjectSearch(e.target.value)}
                />
              </div>

              {/* Status Filter */}
              <div className="space-y-3">
                <Label>Status</Label>
                {statusOptions.map((status) => (
                  <div key={status} className="flex items-center space-x-2">
                    <Checkbox
                      id={`status-${status}`}
                      checked={selectedStatuses.includes(status)}
                      onCheckedChange={() => handleStatusToggle(status)}
                    />
                    <label
                      htmlFor={`status-${status}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {status}
                    </label>
                  </div>
                ))}
              </div>

              {/* Priority Filter */}
              <div className="space-y-3">
                <Label>Priority</Label>
                {priorityOptions.map((priority) => (
                  <div key={priority} className="flex items-center space-x-2">
                    <Checkbox
                      id={`priority-${priority}`}
                      checked={selectedPriorities.includes(priority)}
                      onCheckedChange={() => handlePriorityToggle(priority)}
                    />
                    <label
                      htmlFor={`priority-${priority}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {priority}
                    </label>
                  </div>
                ))}
              </div>

              {/* Date Range */}
              <div className="space-y-3">
                <Label>Date Range</Label>
                <div className="space-y-2">
                  <div>
                    <Label htmlFor="start-date" className="text-xs text-gray-500">
                      From
                    </Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="end-date" className="text-xs text-gray-500">
                      To
                    </Label>
                    <Input
                      id="end-date"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Clear Filters Button */}
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={clearFilters}
                >
                  Clear All Filters
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Cases List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold">Filtered Cases</CardTitle>
                  <CardDescription>
                    {filteredCases.length} of {allCases.length} cases
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => navigate('/my-cases')}>
                    View All Cases
                  </Button>
                  <Button onClick={() => navigate('/cases/create')}>
                    Create New Case
                  </Button>
                </div>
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
              ) : filteredCases.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="mb-4 text-gray-500">
                    {hasActiveFilters
                      ? 'No cases match your filter criteria.'
                      : "You don't have any cases yet."}
                  </p>
                  {hasActiveFilters ? (
                    <Button variant="outline" onClick={clearFilters}>
                      Clear Filters
                    </Button>
                  ) : (
                    <Button onClick={() => navigate('/cases/create')}>
                      Create Your First Case
                    </Button>
                  )}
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
                      {filteredCases.map((caseItem) => (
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
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}