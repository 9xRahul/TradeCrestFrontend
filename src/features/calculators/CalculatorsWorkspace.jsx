import { useState } from 'react';
import { Calculator, ShieldCheck, TrendingUp } from 'lucide-react';
import { CompoundingCalculator } from './CompoundingCalculator';
import { PositionSizingCalculator } from './PositionSizingCalculator';
import { SipCalculator } from './SipCalculator';
import './CalculatorsWorkspace.css';

const CALCULATOR_TABS = [
  {
    id: 'position-sizing',
    label: 'Position Sizing Calculator',
    icon: ShieldCheck,
  },
  {
    id: 'sip',
    label: 'SIP Calculator',
    icon: TrendingUp,
  },
  {
    id: 'compounding',
    label: 'Compounding Timeline',
    icon: Calculator,
  },
];

/**
 * Multi-calculator workspace hosting all 3 TradeTorque calculators on /calculators.
 */
export function CalculatorsWorkspace() {
  const [activeTab, setActiveTab] = useState('position-sizing');

  return (
    <div className="tc-calc-workspace">
      <div className="container">
        <div className="tc-calc-switcher" role="tablist" aria-label="Select calculator">
          {CALCULATOR_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tc-calc-tab ${isActive ? 'tc-calc-tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'position-sizing' && <PositionSizingCalculator />}
      {activeTab === 'sip' && <SipCalculator />}
      {activeTab === 'compounding' && <CompoundingCalculator />}
    </div>
  );
}
