import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PriorityBadge from '../components/PriorityBadge';
import StatusBadge from '../components/StatusBadge';
import { CheckCircle, XCircle, Eye } from 'lucide-react';

const Management: React.FC = () => {
  const { issues, updateIssue } = useApp();
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);

  const handleApprove = (issueId: string) => {
    updateIssue(issueId, { approvalStatus: 'approved' });
    alert('Issue resolution approved successfully!');
  };

  const handleReject = (issueId: string) => {
    updateIssue(issueId, { 
      approvalStatus: 'rejected',
      status: 'In Progress',
      currentPhase: 'Development'
    });
    alert('Issue resolution rejected. Sent back for rework.');
  };

  const getApprovalStatusColor = (status?: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getApprovalStatusText = (status?: string) => {
    switch (status) {
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Rejected';
      default:
        return 'Pending Approval';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Management Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">Review and approve issue resolutions</p>
      </div>

      {/* Issues List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {issues.map((issue) => (
            <li key={issue.id}>
              <div className="px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <p className="text-sm font-medium text-blue-600">{issue.key}</p>
                        <PriorityBadge priority={issue.priority} />
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getApprovalStatusColor(issue.approvalStatus)}`}>
                          {getApprovalStatusText(issue.approvalStatus)}
                        </span>
                      </div>
                      <p className="text-lg font-medium text-gray-900">{issue.issueName}</p>
                      <div className="mt-2 grid grid-cols-2 gap-4 text-sm text-gray-500">
                        <div>
                          <p><strong>Client:</strong> {issue.clientName}</p>
                          <p><strong>Product:</strong> {issue.productName} - {issue.moduleName}</p>
                          <p><strong>Created:</strong> {new Date(issue.createdDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <StatusBadge status={issue.status} phase={issue.currentPhase} />
                          <p className="mt-2"><strong>Assigned to:</strong> {issue.assignedTo || 'Unassigned'}</p>
                          <p><strong>Last Updated:</strong> {new Date(issue.lastUpdated).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Link
                      to={`/issue/${issue.id}`}
                      className="inline-flex items-center px-3 py-1 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View Full Details
                    </Link>
                  </div>
                </div>

                {/* Approval Actions for Resolved Issues */}
                {issue.status === 'Resolved' && issue.approvalStatus === 'pending' && (
                  <div className="mt-4 flex items-center space-x-3">
                    <button
                      onClick={() => handleApprove(issue.id)}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve Resolution
                    </button>
                    <button
                      onClick={() => handleReject(issue.id)}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject & Send Back
                    </button>
                  </div>
                )}

                {/* Show Comments Summary */}
                {issue.comments.length > 0 && (
                  <div className="mt-4">
                    <button
                      onClick={() => setSelectedIssue(selectedIssue === issue.id ? null : issue.id)}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      {selectedIssue === issue.id ? 'Hide' : 'Show'} Comments ({issue.comments.length})
                    </button>
                    
                    {selectedIssue === issue.id && (
                      <div className="mt-3 space-y-3">
                        {issue.comments.map((comment) => (
                          <div key={comment.id} className="bg-gray-50 rounded-lg p-3">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <span className="text-sm font-medium text-gray-900">{comment.author}</span>
                                <span className="text-xs text-gray-500">({comment.role})</span>
                                <span className="text-xs text-blue-600">{comment.phase}</span>
                              </div>
                              <span className="text-xs text-gray-500">{comment.timestamp}</span>
                            </div>
                            <p className="text-sm text-gray-700">{comment.message}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {issues.length === 0 && (
        <div className="text-center py-12">
          <Eye className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No issues found</h3>
          <p className="mt-1 text-sm text-gray-500">
            No issues are available for review.
          </p>
        </div>
      )}
    </div>
  );
};

export default Management;