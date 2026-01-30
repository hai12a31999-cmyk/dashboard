
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { HashRouter, Routes, Route, Navigate } = ReactRouterDOM as any;
const Router = HashRouter;
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DetailedReport from './pages/DetailedReport';
import ReportingPage from './pages/ReportingPage';
import ChangePassword from './pages/ChangePassword';
import ComingSoon from './pages/ComingSoon';
import GenericForm from './pages/GenericForm';
import ProjectForm from './pages/ProjectForm';
import PublicationForm from './pages/PublicationForm';
import { Project, User, Publication, HumanResource, Commercialization, AwardData, EnterpriseCoop, Notification } from './types';
import { MOCK_PROJECTS, MOCK_PUBLICATIONS, MOCK_HR, MOCK_COMMERCIALS, MOCK_AWARDS, MOCK_COOPS } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('st_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('st_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('st_projects');
    return saved ? JSON.parse(saved) : MOCK_PROJECTS;
  });

  const [publications, setPublications] = useState<Publication[]>(() => {
    const saved = localStorage.getItem('st_pubs');
    return saved ? JSON.parse(saved) : MOCK_PUBLICATIONS;
  });

  const [humanResources, setHumanResources] = useState<HumanResource[]>(() => {
    const saved = localStorage.getItem('st_hr');
    return saved ? JSON.parse(saved) : MOCK_HR;
  });

  const [commercials, setCommercials] = useState<Commercialization[]>(() => {
    const saved = localStorage.getItem('st_comm');
    return saved ? JSON.parse(saved) : MOCK_COMMERCIALS;
  });

  const [awards, setAwards] = useState<AwardData[]>(() => {
    const saved = localStorage.getItem('st_awards');
    return saved ? JSON.parse(saved) : MOCK_AWARDS;
  });

  const [coops, setCoops] = useState<EnterpriseCoop[]>(() => {
    const saved = localStorage.getItem('st_coops');
    return saved ? JSON.parse(saved) : MOCK_COOPS;
  });

  useEffect(() => {
    localStorage.setItem('st_projects', JSON.stringify(projects));
    localStorage.setItem('st_pubs', JSON.stringify(publications));
    localStorage.setItem('st_hr', JSON.stringify(humanResources));
    localStorage.setItem('st_comm', JSON.stringify(commercials));
    localStorage.setItem('st_awards', JSON.stringify(awards));
    localStorage.setItem('st_coops', JSON.stringify(coops));
    localStorage.setItem('st_notifications', JSON.stringify(notifications));
  }, [projects, publications, humanResources, commercials, awards, coops, notifications]);

  const addNotification = (message: string, type: Notification['type'] = 'info') => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      type,
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 20)); // Giữ 20 thông báo gần nhất
  };

  const handleLogin = (username: string) => {
    const newUser = { username, isAuthenticated: true };
    setUser(newUser);
    localStorage.setItem('st_user', JSON.stringify(newUser));
    addNotification(`Đăng nhập thành công - Tài khoản: ${username}`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('st_user');
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const handleSaveData = (category: string, data: any) => {
    switch(category) {
      case 'pl01':
        setHumanResources(prev => {
          const exists = prev.find(i => i.id === data.id);
          const newList = exists ? prev.map(i => i.id === data.id ? data : i) : [data, ...prev];
          addNotification(`Đã cập nhật nhân sự: ${data.name}`, 'success');
          return newList;
        });
        break;
      case 'pl02':
        setCommercials(prev => {
          const exists = prev.find(i => i.id === data.id);
          const newList = exists ? prev.map(i => i.id === data.id ? data : i) : [data, ...prev];
          addNotification(`Đã cập nhật thương mại hóa: ${data.title}`, 'success');
          return newList;
        });
        break;
      case 'pl04':
        setAwards(prev => {
          const exists = prev.find(i => i.id === data.id);
          const newList = exists ? prev.map(i => i.id === data.id ? data : i) : [data, ...prev];
          addNotification(`Đã cập nhật giải thưởng: ${data.awardName}`, 'success');
          return newList;
        });
        break;
      case 'pl06':
        setCoops(prev => {
          const exists = prev.find(i => i.id === data.id);
          const newList = exists ? prev.map(i => i.id === data.id ? data : i) : [data, ...prev];
          addNotification(`Đã cập nhật hợp tác: ${data.enterpriseName}`, 'success');
          return newList;
        });
        break;
    }
  };

  const handleImportBatch = (category: string, dataArray: any[]) => {
    try {
      switch(category) {
        case 'pl01': setHumanResources(prev => [...dataArray, ...prev]); break;
        case 'pl02': setCommercials(prev => [...dataArray, ...prev]); break;
        case 'pl03': 
        case 'pl05': setPublications(prev => [...dataArray, ...prev]); break;
        case 'pl04': setAwards(prev => [...dataArray, ...prev]); break;
        case 'pl06': setCoops(prev => [...dataArray, ...prev]); break;
        case 'pl07': setProjects(prev => [...dataArray, ...prev]); break;
      }
      addNotification(`Nhập dữ liệu Excel thành công: ${dataArray.length} bản ghi`, 'success');
    } catch (e) {
      addNotification(`Lỗi khi nhập dữ liệu Excel`, 'error');
    }
  };

  const handleDeleteData = (category: string, id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa bản ghi này?')) return;
    switch(category) {
      case 'pl01': setHumanResources(prev => prev.filter(i => i.id !== id)); break;
      case 'pl02': setCommercials(prev => prev.filter(i => i.id !== id)); break;
      case 'pl04': setAwards(prev => prev.filter(i => i.id !== id)); break;
      case 'pl06': setCoops(prev => prev.filter(i => i.id !== id)); break;
      case 'pl07': setProjects(prev => prev.filter(i => i.id !== id)); break;
      case 'pl03': 
      case 'pl05': setPublications(prev => prev.filter(i => i.id !== id)); break;
    }
    addNotification('Đã xóa dữ liệu thành công', 'warning');
  };

  return (
    <Router>
      <Layout 
        user={user} 
        onLogout={handleLogout} 
        notifications={notifications} 
        onMarkAllRead={markAllRead}
        onClearNotifs={clearNotifications}
      >
        <Routes>
          <Route path="/" element={<Landing user={user} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          
          <Route path="/dashboard" element={user?.isAuthenticated ? (
            <Dashboard 
              projects={projects} 
              publications={publications} 
              humanResources={humanResources}
              commercials={commercials}
              awards={awards}
              coops={coops}
            />
          ) : <Navigate to="/login" />} />

          <Route path="/detailed-report" element={user?.isAuthenticated ? (
            <DetailedReport 
              projects={projects} 
              publications={publications} 
              humanResources={humanResources}
              commercials={commercials}
              awards={awards}
              coops={coops}
            />
          ) : <Navigate to="/login" />} />
          
          <Route path="/reporting" element={user?.isAuthenticated ? (
            <ReportingPage 
              projects={projects} 
              publications={publications} 
              humanResources={humanResources}
              commercials={commercials}
              awards={awards}
              coops={coops}
              onDelete={handleDeleteData}
              onImport={handleImportBatch}
              addNotification={addNotification}
            />
          ) : <Navigate to="/login" />} />
          
          <Route path="/change-password" element={user?.isAuthenticated ? <ChangePassword /> : <Navigate to="/login" />} />
          <Route path="/coming-soon" element={user?.isAuthenticated ? <ComingSoon /> : <Navigate to="/login" />} />
          
          <Route path="/add-generic/:category" element={<GenericForm onSave={handleSaveData} />} />
          <Route path="/edit-generic/:category/:id" element={<GenericForm onSave={handleSaveData} 
            data={{hr: humanResources, comm: commercials, awards: awards, coops: coops}} />} 
          />

          <Route path="/add-project" element={<ProjectForm onSave={(p) => { setProjects([p, ...projects]); addNotification(`Thêm mới đề tài: ${p.title}`, 'success'); }} projects={projects} />} />
          <Route path="/edit-project/:id" element={<ProjectForm onSave={(p) => { setProjects(projects.map(item => item.id === p.id ? p : item)); addNotification(`Đã lưu thay đổi đề tài`, 'success'); }} projects={projects} />} />
          
          <Route path="/add-publication" element={<PublicationForm onSave={(p) => { setPublications([p, ...publications]); addNotification(`Thêm mới bài báo: ${p.title}`, 'success'); }} publications={publications} />} />
          <Route path="/edit-publication/:id" element={<PublicationForm onSave={(p) => { setPublications(publications.map(item => item.id === p.id ? p : item)); addNotification(`Đã lưu thay đổi bài báo`, 'success'); }} publications={publications} />} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
