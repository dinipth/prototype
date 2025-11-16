import React from 'react';
import { users } from '../data';
import BrownBelt from './syllabus/BrownBelt';
import PurpleBelt from './syllabus/PurpleBelt';
import OrangeBelt from './syllabus/OrangeBelt';
import { motion } from 'framer-motion';

export default function Profile({ username }) {
  const u = users[username];
  if (!u) return <div className="profile-wrap"><div className="login-card">User not found</div></div>;

  const Syllabus = u.syllabus === 'Brown' ? BrownBelt : (u.syllabus === 'Purple' ? PurpleBelt : OrangeBelt);

  return (
    <div className="profile-wrap">
      <motion.div initial={{scale:0.98, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.5}} className="profile-card">
        <div className="profile-left">
          <img src={u.image} alt={u.name} className="avatar" />
          <h3 style={{marginTop:12}}>{u.name}</h3>
          <p className="text-muted">{u.belt}</p>
          <p><strong>Last Test:</strong> {u.lastTest}</p>
        </div>

        <div className="profile-right">
          <h4>Overview</h4>
          <p>Welcome <strong>{u.name}</strong> Here is your profile and the syllabus materials for your current belt.</p>

          <h5 className="mt-3">Syllabus</h5>
          <div className="syllabus-grid">
            <div className="syllabus-card">
              <Syllabus />
            </div>
            <div className="syllabus-card">
              <h6>Resources</h6>
              <p>Video lessons and PDFs are available </p>
              <ul>
                
              </ul>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
