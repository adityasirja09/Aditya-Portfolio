import React from 'react';
import { ScanFace, Calendar, Users, FileCheck2, Shield, Activity, Layout } from 'lucide-react';

export default function ProjectMockup({ projectId, large = false }) {
  const cls = `mockup-frame ${large ? 'is-large' : ''}`;

  if (projectId === 'campuserp') {
    return (
      <div className={`${cls} mockup-erp`} aria-hidden="true">
        <div className="mk-browser-bar">
          <span className="mk-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mk-url">campuserp.local / admin-portal</span>
          <span className="mk-status-chip mk-chip-coral">RBAC Active</span>
        </div>

        <div className="mk-erp-body">
          <div className="mk-sidebar">
            <div className="mk-brand">CE</div>
            <div className="mk-nav-line active" />
            <div className="mk-nav-line" />
            <div className="mk-nav-line" />
            <div className="mk-nav-line" />
          </div>

          <div className="mk-main">
            <div className="mk-kpi-row">
              <div className="mk-kpi">
                <Users size={12} />
                <span>Enrollments</span>
                <strong>1,240</strong>
              </div>
              <div className="mk-kpi">
                <Calendar size={12} />
                <span>Timetables</span>
                <strong>38 Live</strong>
              </div>
              <div className="mk-kpi mk-kpi-accent">
                <ScanFace size={12} />
                <span>AI Attendance</span>
                <strong>94.6%</strong>
              </div>
            </div>

            <div className="mk-split-row">
              <div className="mk-chart-card">
                <div className="mk-card-head">
                  <span>Attendance Compliance</span>
                  <em>CSV Ready</em>
                </div>
                <div className="mk-bars">
                  <span style={{ height: '58%' }} />
                  <span style={{ height: '74%' }} />
                  <span style={{ height: '65%' }} />
                  <span style={{ height: '90%' }} className="bar-hi" />
                  <span style={{ height: '82%' }} />
                  <span style={{ height: '95%' }} className="bar-hi" />
                </div>
              </div>

              <div className="mk-scan-card">
                <div className="mk-scan-ring">
                  <ScanFace size={22} />
                </div>
                <strong>Face Gate</strong>
                <span>Verified · Approved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'hospital') {
    return (
      <div className={`${cls} mockup-hms`} aria-hidden="true">
        <div className="mk-browser-bar">
          <span className="mk-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mk-url">smarthospital.local / dashboard</span>
          <span className="mk-status-chip mk-chip-teal">Laravel + MySQL</span>
        </div>

        <div className="mk-hms-body">
          <div className="mk-hms-stats">
            <div className="mk-hms-pill">
              <Activity size={13} />
              <div>
                <strong>142</strong>
                <span>Patients</span>
              </div>
            </div>
            <div className="mk-hms-pill">
              <Calendar size={13} />
              <div>
                <strong>28</strong>
                <span>Appointments</span>
              </div>
            </div>
            <div className="mk-hms-pill">
              <FileCheck2 size={13} />
              <div>
                <strong>64</strong>
                <span>Prescriptions</span>
              </div>
            </div>
          </div>

          <div className="mk-table-card">
            <div className="mk-table-head">
              <span>Today&apos;s Appointments</span>
              <span className="mk-mini-badge">
                <Shield size={10} /> RBAC
              </span>
            </div>
            <div className="mk-table-row">
              <strong>Patient Registration</strong>
              <span>Dr. Mehta</span>
              <em className="mk-pill-ok">Scheduled</em>
            </div>
            <div className="mk-table-row">
              <strong>Follow-up &amp; Rx</strong>
              <span>Dr. Shah</span>
              <em className="mk-pill-wait">In Queue</em>
            </div>
            <div className="mk-table-row">
              <strong>Automated Billing</strong>
              <span>Accounts</span>
              <em className="mk-pill-done">Completed</em>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${cls} mockup-port`} aria-hidden="true">
      <div className="mk-browser-bar">
        <span className="mk-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mk-url">adityasirja.dev</span>
        <span className="mk-status-chip mk-chip-slate">React + Vite</span>
      </div>

      <div className="mk-port-body">
        <div className="mk-port-nav">
          <span className="mk-port-logo">AS</span>
          <div className="mk-port-links">
            <span />
            <span />
            <span />
          </div>
          <span className="mk-port-btn" />
        </div>

        <div className="mk-port-hero">
          <div className="mk-port-left">
            <div className="mk-line-sm" />
            <div className="mk-line-lg" />
            <div className="mk-line-md" />
            <div className="mk-btn-row">
              <span className="mk-cta-solid" />
              <span className="mk-cta-ghost" />
            </div>
          </div>
          <div className="mk-port-right">
            <Layout size={26} />
          </div>
        </div>

        <div className="mk-port-cards">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
