import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { WORKFLOW_PHASES } from '../types';
import PriorityBadge from '../components/PriorityBadge';
import { CheckCircle, ArrowRight, Clock } from 'lucide-react';

const MyTasks: React.FC = () => {
  const { issues, forwardIssue, currentUser } = useApp();
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const [isDone, setIsDone] = useState<{ [key: string]: boolean }>({});

  // Filter issues assigned to current user
  const myTasks = issues.filter(issue => 
    issue.assignedTo === currentUser?.name && 
    issue.status !== 'Resolved'
  );

  const getNextPhase = (currentPhase: string): string => {
    const currentIndex = WORKFLOW_PHASES.indexOf(currentPhase);
    return currentIndex < WORKFLOW_PHASES.length - 1 ? WORKFLOW_PHASES[currentIndex + 1] : 'Resolved';
  };

  const getNextAssignee = (nextPhase: string): string => {
    const assigneeMap: { [key: string]: string } = {
      'Business Analysis': 'Lisa Analyst',
      'Project Management': 'Tom PM',
      'Development': 'Mike Developer',
      'SQA Testing': 'Anna QA',
      'UAT Testing': 'Client ABC',
      'Implementation': 'Mike Developer',
      'Change Request': 'Tom PM',
      'Resolved': ''
    };
    return assigneeMap[nextPhase] || '';
  };

  const handleDone = (issueId: string) => {
    setIsDone(prev => ({ ...prev, [issueId]: true }));
  };

  const handleForward = (issueId: string, currentPhase: string) => {
    if (!isDone[issueId]) {
      alert('Please mark the task as done before forwarding');
      return;
    }
    
    if (!comment.trim()) {
      alert('Please add a comment before forwarding');
      return;
    }

    const nextPhase = getNextPhase(currentPhase);
    const nextAssignee = getNextAssignee(nextPhase);
    
    forwardIssue(issueId, nextPhase, nextAssignee, comment);
    setComment('');
    setSelectedIssue(null);
    setIsDone(prev => ({ ...prev, [issueId]: false }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">My Tasks</h1>
        <p className="mt-1 text-sm text-gray-600">Issues assigned to you</p>
      </div>

      {/* Tasks List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {myTasks.map((issue) => (
            <li key={issue.id}>
              <div className="px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-3">
                        <p className="text-sm font-medium text-blue-600">{issue.key}</p>
                        <PriorityBadge priority={issue.priority} />
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {issue.currentPhase}
                        </span>
                      </div>
                      <p className="text-lg font-medium text-gray-900 mt-1">{issue.issueName}</p>
                      <div className="mt-2 text-sm text-gray-500">
                        <p><strong>Client:</strong> {issue.clientName}</p>
                        <p><strong>Product:</strong> {issue.productName} - {issue.moduleName}</p>
                        <p><strong>Deadline:</strong> {new Date(issue.deadline).toLocaleDateString()}</p>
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
                    onClick={() => handleDone(issue.id)}
                    disabled={isDone[issue.id]}
                    className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {isDone[issue.id] ? 'Done ✓' : 'Mark Done'}
                  </button>
                  
                  <button
                    onClick={() => setSelectedIssue(selectedIssue === issue.id ? null : issue.id)}
                    disabled={!isDone[issue.id]}
                    className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    <ArrowRight className="w-3 h-3 mr-1" />
                    Forward to Next
                  </button>
                </div>

                {/* Comment Section */}
                {selectedIssue === issue.id && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Add Comments for Your Work
                    </label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Describe what you completed..."
                    />
                    <div className="mt-3 flex items-center space-x-3">
                      <button
                        onClick={() => handleForward(issue.id, issue.currentPhase)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                      >
                        Forward to {getNextPhase(issue.currentPhase)}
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

      {myTasks.length === 0 && (
        <div className="text-center py-12">
          <Clock className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks assigned</h3>
          <p className="mt-1 text-sm text-gray-500">
            You have no issues currently assigned to you.
          </p>
        </div>
      )}
    </div>
  );
};

export default MyTasks;