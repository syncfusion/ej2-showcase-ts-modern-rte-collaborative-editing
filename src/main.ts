import '@syncfusion/ej2-tailwind3-theme/styles/sidebar/index.css';
import '@syncfusion/ej2-tailwind3-theme/styles/list-view/index.css';
import '@syncfusion/ej2-tailwind3-theme/styles/avatar/index.css';
import '@syncfusion/ej2-tailwind3-theme/styles/timeline/index.css';
import '@syncfusion/ej2-tailwind3-theme/styles/badge/index.css';
import '@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css';
import './styles/colors.css';
import './styles/typography.css';
import './styles/spacing.css';
import './styles/theme.css';
import './styles/globals.css';
import './styles/app.css';

import { registerLicense } from '@syncfusion/ej2-base';
import type { WebsocketProvider } from 'y-websocket';
import type * as Y from 'yjs';

import { getOrCreateRoomId } from './utils/roomIdGenerator.ts';
import { getCurrentUser } from './services/userService.ts';
import { DEFAULT_EDITOR_HTML } from './utils/mockData.ts';
import * as Collaboration from './services/collaborationService.ts';
import type { CollaborationAdapter } from './services/collaborationService.ts';
import type { User } from './utils/mockData.ts';

import { Header } from './components/Header/Header.ts';
import { Hero } from './components/Hero/Hero.ts';
import { LoadingSpinner } from './components/common/LoadingSpinner.ts';
import { EditorWorkspace } from './components/EditorWorkspace/EditorWorkspace.ts';
import type { EditorWorkspaceHandle } from './components/EditorWorkspace/EditorWorkspace.ts';

// Register Syncfusion license
registerLicense('YOUR_LICENSE_KEY');

document.addEventListener('DOMContentLoaded', (): void => {
    const appEl: HTMLElement | null = document.getElementById('app');
    const headerArea: HTMLElement | null = document.getElementById('header-area');
    const heroArea: HTMLElement | null = document.getElementById('hero-area');
    const loadingArea: HTMLElement | null = document.getElementById('loading-area');
    const workspaceArea: HTMLElement | null = document.getElementById('workspace-area');

    if (!appEl || !headerArea || !heroArea || !loadingArea || !workspaceArea) {
        console.error('Required DOM elements not found');
        return;
    }

    appEl.classList.add('app');

    // Render static sections
    Header(headerArea);
    Hero(heroArea);

    // Show loading spinner
    loadingArea.style.display = '';
    const spinner: ReturnType<typeof LoadingSpinner> = LoadingSpinner(loadingArea, 'Initializing collaboration...');

    // Get or create room ID
    const roomId: string = getOrCreateRoomId();

    // Get current user
    const currentUser: User = getCurrentUser();

    // Initialize Collaboration
    Collaboration.init(roomId, (_ydoc: Y.Doc, provider: WebsocketProvider, adapter: CollaborationAdapter): void => {
        // Hide loading, show workspace
        spinner.destroy();
        loadingArea.style.display = 'none';
        workspaceArea.style.display = '';

        // Presence, cursors, comments, tracked changes and versions are all driven by the
        // editor's collaboration extensions through the shared awareness and Y.Doc.
        const workspaceComponent: EditorWorkspaceHandle = EditorWorkspace(workspaceArea, {
            roomId,
            isConnected: Collaboration.getConnectionStatus(provider),
            currentUser,
            adapter,
            // Seed only a brand-new empty room; existing rooms load from peers.
            seedHtml: adapter.yXmlFragment.length === 0 ? DEFAULT_EDITOR_HTML : undefined
        });

        Collaboration.onStatusChange(provider, (isConnected: boolean): void => {
            workspaceComponent.update({ isConnected });
        });

        // Handle room ID changes via hashchange
        window.addEventListener('hashchange', (): void => {
            const newRoomId: string = getOrCreateRoomId();
            if (newRoomId && newRoomId !== roomId) {
                window.location.reload();
            }
        });
    });
});