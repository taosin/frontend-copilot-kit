import React, { useState } from 'react';
import './App.css';
import ComponentGenerator from './components/ComponentGenerator';
import TestGenerator from './components/TestGenerator';
import CodeRefactor from './components/CodeRefactor';
import DocsGenerator from './components/DocsGenerator';

type TabType = 'component' | 'test' | 'refactor' | 'docs';

function App() {
    const [activeTab, setActiveTab] = useState<TabType>('component');

    const tabs = [
        { id: 'component' as TabType, label: '组件生成器', icon: '🚀' },
        { id: 'test' as TabType, label: '测试生成器', icon: '🧪' },
        { id: 'refactor' as TabType, label: '代码重构', icon: '🔧' },
        { id: 'docs' as TabType, label: '文档生成', icon: '📚' },
    ];

    return (
        <div className="app">
            <header className="app-header">
                <h1>Frontend Copilot Kit</h1>
                <p>AI 驱动的前端开发工具集</p>
            </header>

            <nav className="app-nav">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <span className="tab-icon">{tab.icon}</span>
                        <span className="tab-label">{tab.label}</span>
                    </button>
                ))}
            </nav>

            <main className="app-main">
                {activeTab === 'component' && <ComponentGenerator />}
                {activeTab === 'test' && <TestGenerator />}
                {activeTab === 'refactor' && <CodeRefactor />}
                {activeTab === 'docs' && <DocsGenerator />}
            </main>

            <footer className="app-footer">
                <p>© 2024 Frontend Copilot Kit. 开源项目</p>
            </footer>
        </div>
    );
}

export default App;
