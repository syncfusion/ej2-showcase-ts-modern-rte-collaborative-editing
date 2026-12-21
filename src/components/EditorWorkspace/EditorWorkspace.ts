import { EditorContainer } from './EditorContainer.ts';
import type { User } from '../../utils/mockData.ts';
import type { CollaborationAdapter } from '../../services/collaborationService.ts';
import './EditorWorkspace.css';

export interface EditorWorkspaceConfig {
    roomId: string;
    isConnected: boolean;
    currentUser: User;
    adapter: CollaborationAdapter;
    /** Initial HTML for a brand-new empty room; omitted when peers already have content. */
    seedHtml?: string;
}

export interface EditorWorkspaceHandle {
    update: (newConfig: Partial<Pick<EditorWorkspaceConfig, 'isConnected'>>) => void;
}

export function EditorWorkspace(container: HTMLElement, config: EditorWorkspaceConfig): EditorWorkspaceHandle {
    const section: HTMLElement = document.createElement('section');
    section.className = 'editor-workspace';

    const editorContainerArea: HTMLDivElement = document.createElement('div');
    editorContainerArea.id = 'editor-container-area';

    section.appendChild(editorContainerArea);
    container.appendChild(section);

    // Comments, Track Changes and Version History open their panels in the editor's own sidebar.
    const editorContainerComponent: ReturnType<typeof EditorContainer> = EditorContainer(editorContainerArea, {
        roomId: config.roomId,
        isConnected: config.isConnected,
        currentUser: config.currentUser,
        adapter: config.adapter,
        seedHtml: config.seedHtml
    });

    return { update: editorContainerComponent.update };
}
