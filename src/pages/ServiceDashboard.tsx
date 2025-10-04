import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PriorityBadge from '../components/PriorityBadge';
import { CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';

const ServiceDashboard: React.FC = () => {
  const { issues, updateIssue, forwardIssue, currentUser } = useApp();
  
  // Filter issues for service engineers
  const serviceIssues = issues.filter(issue => 
    issue.currentPhase === 'Service Inquiry' || 
    (issue.assignedTo === currentUser?.name && issue.currentPhase === 'Service Inquiry')
  );

  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  const [comment, setComment] = useState('');

  const handleAccept = (issueId: string) => {
    updateIssue(issueId, { 
      assignedTo: currentUser?.name || 'Service Engineer',
      status: 'In Progress'
    });
    setSelectedIssue(null);
  };

  const handleForward = (issueId: string) => {
    if (!comment.trim()) {
      alert('Please add a comment before forwarding');
      return;
    }
    
    forwardIssue(issueId, 'Business Analysis', 'Lisa Analyst', comment);
    setComment('');
    setSelectedIssue(null);
  };

  const handleSolved = (issueId: string) => {
    if (!comment.trim()) {
      alert('Please add remarks before marking as solved');
      return;
    }
    
    forwardIssue(issueId, 'Resolved', '', comment);
    setComment('');
    setSelectedIssue(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Service Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">Manage and process client issues</p>
      </div>

      {/* Issues List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {serviceIssues.map((issue) => (
            <li key={issue.id}>
              <div className="px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-3">
                        <p className="text-sm font-medium text-blue-600">{issue.key}</p>
                        <PriorityBadge priority={issue.priority} />
                      </div>
                      <p className="text-lg font-medium text-gray-900 mt-1">{issue.issueName}</p>
                      <div className="mt-2 text-sm text-gray-500">
                        <p><strong>Client:</strong> {issue.clientName}</p>
                        <p><strong>Product:</strong> {issue.productName} - {issue.moduleName}</p>
                        <p><strong>Deadline:</strong> {new Date(issue.deadline).toLocaleDateString()}</p>
                        <p><strong>Description:</strong> {issue.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Link
                      to={`/issue/${issue.id}`}
                      className="inline-flex items-center px-3 py-1 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                    >
                      View Details
                    </Link>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex items-center space-x-3">
                  <button
                    onClick={() => handleAccept(issue.id)}
                    disabled={issue.assignedTo === currentUser?.name}
                    className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {issue.assignedTo === currentUser?.name ? 'Accepted' : 'Accept'}
                  </button>
                  
                  <button
                    onClick={() => setSelectedIssue(selectedIssue === issue.id ? null : issue.id)}
                    className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700"
                  >
                    <ArrowRight className="w-3 h-3 mr-1" />
                    Forward To
                  </button>
                  
                  <button
                    onClick={() => setSelectedIssue(selectedIssue === issue.id ? null : issue.id)}
                    className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-white bg-purple-600 hover:bg-purple-700"
                  >
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Mark Solved
                  </button>
                </div>

                {/* Comment Section */}
                {selectedIssue === issue.id && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Add Remarks/Comments
                    </label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your remarks..."
                    />
                    <div className="mt-3 flex items-center space-x-3">
                      <button
                        onClick={() => handleForward(issue.id)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                      >
                        Forward to Business Analysis
                      </button>
                      <button
                        onClick={() => handleSolved(issue.id)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                      >
                        Mark as Solved
                      </button>
                      <button
                        onClick={() => {
                          setSelectedIssue(null);
                          setComment('');
                        }}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {serviceIssues.length === 0 && (
        <div className="text-center py-12">
          <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No issues assigned</h3>
          <p className="mt-1 text-sm text-gray-500">
            No issues are currently in the service inquiry phase.
          </p>
        </div>
      )}
    </div>
  );
};

export default ServiceDashboard;