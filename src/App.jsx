import React from 'react';
import { EditorProvider, useEditor } from './context/EditorContext';
import Layout from './components/Layout';
import EditorView from './components/EditorView';
import AssetManager from './components/AssetManager';
import SettingsView from './components/SettingsView';
import './App.css';

const MainApp = () => {
  const { activeTab } = useEditor();

  return (
    <Layout>
      {activeTab === 'editor' && <EditorView />}
      {activeTab === 'assets' && <AssetManager />}
      {activeTab === 'settings' && <SettingsView />}
    </Layout>
  );
};

function App() {
  return (
    <EditorProvider>
      <MainApp />
    </EditorProvider>
  );
}

export default App;
