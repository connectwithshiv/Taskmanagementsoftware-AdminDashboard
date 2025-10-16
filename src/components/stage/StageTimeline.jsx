import { Clock, CheckCircle, XCircle, AlertTriangle, User, Calendar } from 'lucide-react';
import { CHECKING_STATUS } from '../../utils/constants';

const StageTimeline = ({ stage }) => {
  // Generate timeline events based on stage history
  const generateTimelineEvents = () => {
    const events = [];

    // Stage Assigned
    events.push({
      id: 1,
      type: 'assigned',
      title: 'Stage Assigned',
      description: `Assigned to ${stage.doer} (Doer) and ${stage.checker} (Checker)`,
      date: stage.assignDate,
      icon: User,
      color: 'blue'
    });

    // Stage Started (if in progress or completed)
    if (stage.status !== 'Locked') {
      events.push({
        id: 2,
        type: 'started',
        title: 'Work Started',
        description: `${stage.doer} started working on this stage`,
        date: stage.assignDate,
        icon: Clock,
        color: 'purple'
      });
    }

    // Stage Submitted (if completed)
    if (stage.status === 'Completed' || stage.checkingStatus !== CHECKING_STATUS.PENDING) {
      events.push({
        id: 3,
        type: 'submitted',
        title: 'Submitted for Checking',
        description: `${stage.doer} submitted work for verification`,
        date: stage.lastUpdated,
        icon: CheckCircle,
        color: 'yellow'
      });
    }

    // Checking Status
    if (stage.checkingStatus === CHECKING_STATUS.APPROVED) {
      events.push({
        id: 4,
        type: 'approved',
        title: 'Stage Approved',
        description: `${stage.checker} approved the work`,
        date: stage.checkedDate || stage.lastUpdated,
        icon: CheckCircle,
        color: 'green'
      });
    } else if (stage.checkingStatus === CHECKING_STATUS.REJECTED) {
      events.push({
        id: 4,
        type: 'rejected',
        title: 'Stage Rejected',
        description: `${stage.checker} rejected the work`,
        date: stage.checkedDate || stage.lastUpdated,
        icon: XCircle,
        color: 'red'
      });
    } else if (stage.checkingStatus === CHECKING_STATUS.NEEDS_REVISION) {
      events.push({
        id: 4,
        type: 'revision',
        title: 'Needs Revision',
        description: `${stage.checker} requested revisions`,
        date: stage.checkedDate || stage.lastUpdated,
        icon: AlertTriangle,
        color: 'orange'
      });
    }

    return events;
  };

  const events = generateTimelineEvents();

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600 border-blue-300',
      purple: 'bg-purple-100 text-purple-600 border-purple-300',
      yellow: 'bg-yellow-100 text-yellow-600 border-yellow-300',
      green: 'bg-green-100 text-green-600 border-green-300',
      red: 'bg-red-100 text-red-600 border-red-300',
      orange: 'bg-orange-100 text-orange-600 border-orange-300'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Activity Timeline</h3>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

        {/* Timeline Events */}
        <div className="space-y-6">
          {events.map((event, index) => {
            const IconComponent = event.icon;
            const isLast = index === events.length - 1;

            return (
              <div key={event.id} className="relative flex gap-4">
                {/* Icon Circle */}
                <div
                  className={`relative z-10 w-12 h-12 rounded-full border-4 flex items-center justify-center ${getColorClasses(
                    event.color
                  )}`}
                >
                  <IconComponent size={20} />
                </div>

                {/* Event Content */}
                <div className={`flex-1 ${isLast ? '' : 'pb-6'}`}>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-800">{event.title}</h4>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar size={12} />
                        {event.date}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{event.description}</p>

                    {/* Feedback (if available) */}
                    {event.type === 'approved' && stage.checkerFeedback && (
                      <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded">
                        <p className="text-xs text-green-700 font-medium">Feedback:</p>
                        <p className="text-xs text-green-800 mt-1">{stage.checkerFeedback}</p>
                      </div>
                    )}

                    {event.type === 'rejected' && stage.checkerFeedback && (
                      <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded">
                        <p className="text-xs text-red-700 font-medium">Reason:</p>
                        <p className="text-xs text-red-800 mt-1">{stage.checkerFeedback}</p>
                      </div>
                    )}

                    {event.type === 'revision' && stage.checkerFeedback && (
                      <div className="mt-3 p-2 bg-orange-50 border border-orange-200 rounded">
                        <p className="text-xs text-orange-700 font-medium">Revision Notes:</p>
                        <p className="text-xs text-orange-800 mt-1">{stage.checkerFeedback}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Current Status Indicator */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-semibold text-blue-800 mb-1">Current Status:</p>
          <p className="text-sm text-blue-700">
            {stage.checkingStatus === CHECKING_STATUS.APPROVED
              ? '✅ Stage completed and approved'
              : stage.checkingStatus === CHECKING_STATUS.PENDING && stage.status === 'Completed'
              ? '⏳ Waiting for checker review'
              : stage.status === 'In Progress'
              ? '📝 Work in progress'
              : stage.status === 'Locked'
              ? '🔒 Locked - waiting for previous stage'
              : '⏸ Ready to start'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StageTimeline;