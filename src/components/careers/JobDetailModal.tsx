'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Users, Briefcase, ArrowRight } from 'lucide-react';
import JobApplicationModal from './JobApplicationModal';

interface JobDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  position: {
    id: number;
    title: string;
    department: string;
    location: string;
    type: string;
    description: string;
  } | null;
}

const JobDetailModal = ({ isOpen, onClose, position }: JobDetailModalProps) => {
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const handleApplyClick = () => {
    setShowApplicationForm(true);
  };

  const handleClose = () => {
    setShowApplicationForm(false);
    onClose();
  };

  if (!position) {
    return null;
  }

  return (
    <>
      <Dialog open={isOpen && !showApplicationForm} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">{position.title}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 mt-4">
            {/* Job Details */}
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Briefcase className="w-4 h-4" />
                {position.department}
              </span>
              <div className="flex items-center gap-1 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4" />
                {position.location}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground text-sm">
                <Clock className="w-4 h-4" />
                {position.type}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">About the Role</h3>
              <p className="text-muted-foreground leading-relaxed">
                {position.description}
              </p>
            </div>

            {/* Responsibilities */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">Key Responsibilities</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Design and implement scalable solutions using modern technologies</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Collaborate with cross-functional teams to deliver exceptional results</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Contribute to code reviews and technical discussions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Stay up-to-date with industry trends and best practices</span>
                </li>
              </ul>
            </div>

            {/* Requirements */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">Requirements</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>3+ years of experience in relevant field</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Strong problem-solving and communication skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Ability to work in a fast-paced environment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Passion for learning and growth</span>
                </li>
              </ul>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">What We Offer</h3>
              <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  <span>Competitive salary</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  <span>Remote work</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  <span>Health insurance</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  <span>Learning budget</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  <span>Flexible hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  <span>Team retreats</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  <span>Equity options</span>
                </div>
              </div>
            </div>

            {/* Apply Button */}
            <div className="flex gap-3 pt-4 border-t border-border">
              <Button variant="outline" onClick={onClose} className="flex-1">
                Close
              </Button>
              <Button 
                onClick={handleApplyClick} 
                className="flex-1 gradient-primary shadow-glow"
              >
                Apply Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Application Form Modal */}
      <JobApplicationModal
        isOpen={showApplicationForm}
        onClose={handleClose}
        jobTitle={position.title}
        department={position.department}
      />
    </>
  );
};

export default JobDetailModal;
