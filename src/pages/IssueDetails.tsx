import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PriorityBadge from '../components/PriorityBadge';
import StatusBadge from '../components/StatusBadge';
import { ArrowLeft, Calendar, User, Package, FileText } from 'lucide-react';

const IssueDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { issues } = useApp();
  
  const issue = issues.find(i => i.id === id);

  if (!issue) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-medium text-gray-900">Issue not found</h2>
        <Link to="/" className="mt-4 text-blue-600 hover:text-blue-800">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{issue.issueName}</h1>
          <p className="text-sm text-gray-600">{issue.key}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Issue Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Issue Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <Package className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Client:</span>
                <span className="text-sm font-medium">{issue.clientName}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Package className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Product:</span>
                <span className="text-sm font-medium">{issue.productName}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Package className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Module:</span>
                <span className="text-sm font-medium">{issue.moduleName}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Deadline:</span>
                <span className="text-sm font-medium">{new Date(issue.deadline).toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Assigned to:</span>
                <span className="text-sm font-medium">{issue.assignedTo || 'Unassigned'}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">Priority:</span>
                <PriorityBadge priority={issue.priority} />
              </div>
            </div>
            
            <div className="border-t pt-4">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Description</h3>
              <p className="text-sm text-gray-700">{issue.description}</p>
            </div>

            {issue.screenshot && (
              <div className="border-t pt-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2">Attached Screenshot</h3>
                <p className="text-sm text-gray-500">{issue.screenshot}</p>
              </div>
            )}
          </div>

          {/* Comments Section */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Comments & Progress</h2>
            
            {issue.comments.length > 0 ? (
              <div className="space-y-4">
                {issue.comments.map((comment) => (
                  <div key={comment.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium text-gray-900">{comment.author}</span>
                        <span className="text-xs text-gray-500">({comment.role})</span>
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                          {comment.phase}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">{comment.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-700">{comment.message}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No comments yet.</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Status</h2>
            <StatusBadge status={issue.status} phase={issue.currentPhase} />
            
            <div className="mt-4 text-sm text-gray-500">
              <p><strong>Created:</strong> {new Date(issue.createdDate).toLocaleDateString()}</p>
              <p><strong>Last Updated:</strong> {new Date(issue.lastUpdated).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Workflow Progress */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Workflow Progress</h2>
            <div className="space-y-3">
              {[
                'Service Inquiry',
                'Business Analysis', 
                'Project Management',
                'Development',
                'SQA Testing',
                'UAT Testing',
                'Implementation',
                'Resolved'
              ].map((phase, index) => {
                const isCurrentPhase = phase === issue.currentPhase;
                const isPastPhase = issue.comments.some(c => c.phase === phase) || 
                                   ['Service Inquiry', 'Business Analysis', 'Project Management', 'Development', 'SQA Testing', 'UAT Testing', 'Implementation'].indexOf(phase) < 
                                   ['Service Inquiry', 'Business Analysis', 'Project Management', 'Development', 'SQA Testing', 'UAT Testing', 'Implementation'].indexOf(issue.currentPhase);
                
                return (
                  <div key={phase} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      isCurrentPhase ? 'bg-blue-500' : 
                      isPastPhase ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                    <span className={`text-sm ${
                      isCurrentPhase ? 'font-medium text-blue-600' :
                      isPastPhase ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {phase}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueDetails;