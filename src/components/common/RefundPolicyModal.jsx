import { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { academyInfo } from '../../config/academyInfo';
import './RefundPolicyModal.css';

/**
 * Accessible modal displaying the full Detailed Refund Policy.
 */
export function RefundPolicyModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="tc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="refund-modal-title"
      onClick={onClose}
    >
      <div className="tc-modal tc-refund-modal" onClick={(e) => e.stopPropagation()}>
        <div className="tc-modal__header">
          <div>
            <span className="tc-refund-modal__eyebrow">
              <ShieldCheck size={14} aria-hidden="true" />
              100% Course Fee Refund Guarantee
            </span>
            <h2 id="refund-modal-title" className="tc-modal__title">
              {academyInfo.name}: Detailed Refund Policy
            </h2>
          </div>

          <button
            type="button"
            className="tc-modal__close"
            onClick={onClose}
            aria-label="Close refund policy"
          >
            <X size={20} />
          </button>
        </div>

        <div className="tc-refund-modal__body">
          <p className="tc-refund-modal__intro">
            At {academyInfo.fullName}, we want every student to join with confidence. That
            is why we offer a 100% course fee refund if you decide the course isn&apos;t
            right for you during the first three classes.
          </p>

          <section className="tc-refund-modal__section">
            <h3>1. Eligibility for a refund</h3>
            <p>You can request a full refund of your course fee if:</p>
            <ul>
              <li>You are a registered and fee-paid student of a {academyInfo.name} course, and</li>
              <li>
                Your refund request reaches us on or before 11:59 PM (IST) on the day the
                third class of your batch is held.
              </li>
            </ul>
            <p>
              You do not need to give a reason. If the course doesn&apos;t feel right for
              you, simply let us know within the refund window.
            </p>
          </section>

          <section className="tc-refund-modal__section">
            <h3>2. When you are not eligible for a refund</h3>
            <ul>
              <li>
                Requests received after 11:59 PM (IST) on the day of the third class will
                not be accepted, for any reason.
              </li>
              <li>
                The refund window is based on the third class conducted for your batch, not
                the number of classes you personally attended. If you miss Class 1, 2 or 3,
                the deadline does not change.
              </li>
              <li>
                Students who join a batch after the third class has already been held are
                not eligible for a refund.
              </li>
              <li>
                Students removed from the course for misconduct, such as sharing course
                material, recording sessions without permission, or abusive behaviour, are
                not eligible for a refund.
              </li>
            </ul>
          </section>

          <section className="tc-refund-modal__section">
            <h3>3. How to request a refund</h3>
            <p>Send your request through one of the following:</p>
            <ul>
              <li>Email: {academyInfo.contact.refundEmail}</li>
              <li>WhatsApp / Phone: {academyInfo.contact.phone}</li>
            </ul>
            <p>Please include:</p>
            <ul>
              <li>Your full name</li>
              <li>Registered mobile number / email</li>
              <li>Course and batch name</li>
              <li>Payment reference / transaction ID</li>
            </ul>
            <p>
              The time your message is received by us (email timestamp or WhatsApp delivery
              time) will be treated as the time of request.
            </p>
          </section>

          <section className="tc-refund-modal__section">
            <h3>4. Refund amount</h3>
            <p>
              Eligible students will receive 100% of the course fee paid, with no
              deductions from {academyInfo.name}.
            </p>
          </section>

          <section className="tc-refund-modal__section">
            <h3>5. Refund processing time</h3>
            <ul>
              <li>
                Approved refunds will be processed within 7 working days of receiving your
                request.
              </li>
              <li>
                The amount will be credited to the original payment method (UPI, bank
                account, card, etc.).
              </li>
              <li>
                Depending on your bank or payment provider, it may take an additional 5–7
                working days to reflect in your account.
              </li>
            </ul>
          </section>

          <section className="tc-refund-modal__section">
            <h3>6. After a refund</h3>
            <p>Once a refund is processed:</p>
            <ul>
              <li>
                Your access to classes, recordings, study material and community groups will
                be removed.
              </li>
              <li>
                You may re-enrol in a future batch at the fee applicable at that time. The
                refund policy is not applicable if you have re-enrolled for the course.
              </li>
            </ul>
          </section>

          <section className="tc-refund-modal__section">
            <h3>7. Batch rescheduling</h3>
            <p>
              If {academyInfo.name} reschedules or postpones any of the first three classes,
              the refund deadline will move to 11:59 PM (IST) on the day the third class
              is actually held.
            </p>
            <p>
              If {academyInfo.name} cancels a batch before it begins, all enrolled students
              will receive a full refund or may choose to move to the next batch.
            </p>
          </section>

          <section className="tc-refund-modal__section">
            <h3>8. Contact</h3>
            <p>
              For any questions about this policy, contact us at{' '}
              {academyInfo.contact.email} or via WhatsApp ({academyInfo.contact.phone}).
            </p>
            <p className="tc-refund-modal__note">
              {academyInfo.name} reserves the right to update this policy. Any changes will
              apply only to enrolments made after the updated date.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
