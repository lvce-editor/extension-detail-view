import { terminate } from '@lvce-editor/viewlet-registry'
import { copyExtensionId } from '../CopyExtensionId/CopyExtensionId.ts'
import { copyExtensionInfo } from '../CopyExtensionInfo/CopyExtensionInfo.ts'
import * as CopyImage from '../CopyImage/CopyImage.ts'
import { copyImageUrl } from '../CopyImageUrl/CopyImageUrl.ts'
import { copyReadmeLink } from '../CopyReadmeLink/CopyReadmeLink.ts'
import * as Create from '../Create/Create.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import * as Dispose from '../Dispose/Dispose.ts'
import * as ExecuteCopy from '../ExecuteCopy/ExecuteCopy.ts'
import * as WrapCommand from '../ExtensionDetailStates/ExtensionDetailStates.ts'
import * as FocusNextTab from '../FocusNextTab/FocusNextTab.ts'
import * as FocusPreviousTab from '../FocusPreviousTab/FocusPreviousTab.ts'
import * as GetCommandIds from '../GetCommandIds/GetCommandIds.ts'
import { getComponentDom } from '../GetComponentDom/GetComponentDom.ts'
import * as GetComponentState from '../GetComponentState/GetComponentState.ts'
import { getKeyBindings } from '../GetKeyBindings/GetKeyBindings.ts'
import { getMenuEntries2 } from '../GetMenuEntries2/GetMenuEntries2.ts'
import * as GetMenuEntries from '../GetMenuEntries/GetMenuEntries.ts'
import { getMenuIds } from '../GetMenuIds/GetMenuIds.ts'
import * as GetMenus from '../GetMenus/GetMenus.ts'
import * as GithubApiRequest from '../GithubApiRequest/GithubApiRequest.ts'
import { handleAdditionalDetailContextMenu } from '../HandleAdditionalDetailContextMenu/HandleAdditionalDetailContextMenu.ts'
import { handleChangelogContextMenu } from '../HandleChangelogContextMenu/HandleChangelogContextMenu.ts'
import * as HandleClickCategory from '../HandleClickCategory/HandleClickCategory.ts'
import * as HandleClickDisable from '../HandleClickDisable/HandleClickDisable.ts'
import { handleClickDisableOptions } from '../HandleClickDisableOptions/HandleClickDisableOptions.ts'
import { handleClickDisableWorkspace } from '../HandleClickDisableWorkspace/HandleClickDisableWorkspace.ts'
import { handleClickEnable } from '../HandleClickEnable/HandleClickEnable.ts'
import { handleClickEnableOptions } from '../HandleClickEnableOptions/HandleClickEnableOptions.ts'
import { handleClickEnableWorkspace } from '../HandleClickEnableWorkspace/HandleClickEnableWorkspace.ts'
import * as HandleClickFeatures from '../HandleClickFeatures/HandleClickFeatures.ts'
import * as HandleClickScrollToTop from '../HandleClickScrollToTop/HandleClickScrollToTop.ts'
import * as HandleClickSetColorTheme from '../HandleClickSetColorTheme/HandleClickSetColorTheme.ts'
import * as HandleClickSettings from '../HandleClickSettings/HandleClickSettings.ts'
import * as HandleClickSize from '../HandleClickSize/HandleClickSize.ts'
import * as HandleClickUninstall from '../HandleClickUninstall/HandleClickUninstall.ts'
import { handleColorThemeChanged } from '../HandleColorThemeChanged/HandleColorThemeChanged.ts'
import * as HandleContentsClick from '../HandleContentsClick/HandleContentsClick.ts'
import { handleExtensionsChanged } from '../HandleExtensionsChanged/HandleExtensionsChanged.ts'
import * as HandleExtensionsStatusUpdate from '../HandleExtensionsStatusUpdate/HandleExtensionsStatusUpdate.ts'
import { handleHeaderContextMenu } from '../HandleHeaderContextMenu/HandleHeaderContextMenu.ts'
import * as HandleIconError from '../HandleIconError/HandleIconError.ts'
import { handleImageContextMenu } from '../HandleImageContextMenu/HandleImageContextMenu.ts'
import * as HandleMarkdownImageError from '../HandleMarkdownImageError/HandleMarkdownImageError.ts'
import * as HandleMessagePort from '../HandleMessagePort/HandleMessagePort.ts'
import * as HandleMouseEnterEnable from '../HandleMouseEnterEnable/HandleMouseEnterEnable.ts'
import * as HandleMouseLeaveEnable from '../HandleMouseLeaveEnable/HandleMouseLeaveEnable.ts'
import * as HandleReadmeClick from '../HandleReadmeClick/HandleReadmeClick.ts'
import { handleReadmeContextMenu } from '../HandleReadmeContextMenu/HandleReadmeContextMenu.ts'
import { handleResourceLinkClick } from '../HandleResourceLinkClick/HandleResourceLinkClick.ts'
import * as HandleScroll from '../HandleScroll/HandleScroll.ts'
import { handleSelectionChange } from '../HandleSelectionChange/HandleSelectionChange.ts'
import { handleTabFocus } from '../HandleTabFocus/HandleTabFocus.ts'
import * as HandleTabsClick from '../HandleTabsClick/HandleTabsClick.ts'
import { hideSizeLink } from '../HideSizeLink/HideSizeLink.ts'
import * as LoadContent2 from '../LoadContent2/LoadContent2.ts'
import * as OpenFolderInEditor from '../OpenFolderInEditor/OpenFolderInEditor.ts'
import * as OpenImageInNewTab from '../OpenImageInNewTab/OpenImageInNewTab.ts'
import * as Render2 from '../Render2/Render2.ts'
import * as RenderEventListeners from '../RenderEventListeners/RenderEventListeners.ts'
import * as RenderTitle from '../RenderTitle/RenderTitle.ts'
import * as Resize from '../Resize/Resize.ts'
import * as SaveState from '../SaveState/SaveState.ts'
import * as SelectTab from '../SelectTab/SelectTab.ts'
import * as SetComponentState from '../SetComponentState/SetComponentState.ts'

const handleDirectMessagePort = (port: MessagePort, setAsRendererProcess = true): Promise<void> =>
  HandleMessagePort.handleMessagePort(port, commandMap, setAsRendererProcess)

export const commandMap = {
  'ExtensionDetail.copyExtensionId': WrapCommand.wrapCommand(copyExtensionId),
  'ExtensionDetail.copyExtensionInfo': WrapCommand.wrapCommand(copyExtensionInfo),
  'ExtensionDetail.copyImage': WrapCommand.wrapCommand(CopyImage.copyImage),
  'ExtensionDetail.copyImageUrl': WrapCommand.wrapCommand(copyImageUrl),
  'ExtensionDetail.copyReadmeLink': WrapCommand.wrapCommand(copyReadmeLink),
  'ExtensionDetail.create': Create.create,
  'ExtensionDetail.diff2': Diff2.diff2,
  'ExtensionDetail.dispose': Dispose.dispose,
  'ExtensionDetail.executeCopy': WrapCommand.wrapCommand(ExecuteCopy.executeCopy),
  'ExtensionDetail.focusNextTab': WrapCommand.wrapCommand(FocusNextTab.focusNextTab),
  'ExtensionDetail.focusPreviousTab': WrapCommand.wrapCommand(FocusPreviousTab.focusPreviousTab),
  'ExtensionDetail.getCommandIds': GetCommandIds.getCommandIds,
  'ExtensionDetail.getComponentDom': getComponentDom,
  'ExtensionDetail.getComponentState': GetComponentState.getComponentState,
  'ExtensionDetail.getKeyBindings': getKeyBindings,
  'ExtensionDetail.getMenuEntries': GetMenuEntries.getMenuEntries,
  'ExtensionDetail.getMenuEntries2': WrapCommand.wrapGetter(getMenuEntries2),
  'ExtensionDetail.getMenuIds': getMenuIds,
  'ExtensionDetail.getMenus': GetMenus.getMenus,
  'ExtensionDetail.handleAdditionalDetailsContextMenu': WrapCommand.wrapCommand(handleAdditionalDetailContextMenu),
  'ExtensionDetail.handleChangelogContextMenu': WrapCommand.wrapCommand(handleChangelogContextMenu),
  'ExtensionDetail.handleClickCategory': WrapCommand.wrapCommand(HandleClickCategory.handleClickCategory),
  'ExtensionDetail.handleClickDisable': WrapCommand.wrapCommand(HandleClickDisable.handleClickDisable),
  'ExtensionDetail.handleClickDisableOptions': WrapCommand.wrapCommand(handleClickDisableOptions),
  'ExtensionDetail.handleClickDisableWorkspace': WrapCommand.wrapCommand(handleClickDisableWorkspace),
  'ExtensionDetail.handleClickEnable': WrapCommand.wrapCommand(handleClickEnable),
  'ExtensionDetail.handleClickEnableOptions': WrapCommand.wrapCommand(handleClickEnableOptions),
  'ExtensionDetail.handleClickEnableWorkspace': WrapCommand.wrapCommand(handleClickEnableWorkspace),
  'ExtensionDetail.handleClickScrollToTop': WrapCommand.wrapCommand(HandleClickScrollToTop.handleClickScrollToTop),
  'ExtensionDetail.handleClickSetColorTheme': WrapCommand.wrapCommand(HandleClickSetColorTheme.handleClickSetColorTheme),
  'ExtensionDetail.handleClickSettings': WrapCommand.wrapCommand(HandleClickSettings.handleClickSettings),
  'ExtensionDetail.handleClickSize': WrapCommand.wrapCommand(HandleClickSize.handleClickSize),
  'ExtensionDetail.handleClickUninstall': WrapCommand.wrapCommand(HandleClickUninstall.handleClickUninstall),
  'ExtensionDetail.handleColorThemeChanged': WrapCommand.wrapCommand(handleColorThemeChanged),
  'ExtensionDetail.handleContentsClick': WrapCommand.wrapSerialCommand(HandleContentsClick.handleContentsClick),
  'ExtensionDetail.handleExtensionsChanged': WrapCommand.wrapCommand(handleExtensionsChanged),
  'ExtensionDetail.handleExtensionsStatusUpdate': WrapCommand.wrapCommand(HandleExtensionsStatusUpdate.handleExtensionsStatusUpdate),
  'ExtensionDetail.handleFeaturesClick': WrapCommand.wrapCommand(HandleClickFeatures.handleClickFeatures),
  'ExtensionDetail.handleHeaderContextMenu': WrapCommand.wrapCommand(handleHeaderContextMenu),
  'ExtensionDetail.handleIconError': WrapCommand.wrapCommand(HandleIconError.handleIconError),
  'ExtensionDetail.handleImageContextMenu': WrapCommand.wrapCommand(handleImageContextMenu),
  'ExtensionDetail.handleMarkdownImageError': WrapCommand.wrapCommand(HandleMarkdownImageError.handleMarkdownImageError),
  'ExtensionDetail.handleMessagePort': handleDirectMessagePort,
  'ExtensionDetail.handleMouseEnterEnable': WrapCommand.wrapCommand(HandleMouseEnterEnable.handleMouseEnterEnable),
  'ExtensionDetail.handleMouseLeaveEnable': WrapCommand.wrapCommand(HandleMouseLeaveEnable.handleMouseLeaveEnable),
  'ExtensionDetail.handleReadmeClick': WrapCommand.wrapCommand(HandleReadmeClick.handleReadmeClick),
  'ExtensionDetail.handleReadmeContextMenu': WrapCommand.wrapCommand(handleReadmeContextMenu),
  'ExtensionDetail.handleResourceLinkClick': WrapCommand.wrapCommand(handleResourceLinkClick),
  'ExtensionDetail.handleScroll': WrapCommand.wrapCommand(HandleScroll.handleScroll),
  'ExtensionDetail.handleSelectionChange': WrapCommand.wrapCommand(handleSelectionChange),
  'ExtensionDetail.handleTabFocus': WrapCommand.wrapCommand(handleTabFocus),
  'ExtensionDetail.handleTabsClick': WrapCommand.wrapAsyncCommand(HandleTabsClick.handleTabsClickWithContext),
  'ExtensionDetail.handleWheel': WrapCommand.wrapCommand(HandleScroll.handleScroll), // deprecated
  'ExtensionDetail.hideSizeLink': WrapCommand.wrapCommand(hideSizeLink),
  'ExtensionDetail.loadContent2': WrapCommand.wrapCommand(LoadContent2.loadContent2),
  'ExtensionDetail.mockGithubApi': WrapCommand.wrapCommand(GithubApiRequest.handleMockGithubApi),
  'ExtensionDetail.openFolderInEditor': WrapCommand.wrapCommand(OpenFolderInEditor.openFolderInEditor),
  'ExtensionDetail.openImageInNewTab': WrapCommand.wrapCommand(OpenImageInNewTab.openImageInNewTab),
  'ExtensionDetail.render2': Render2.render2,
  'ExtensionDetail.renderEventListeners': RenderEventListeners.renderEventListeners,
  'ExtensionDetail.renderTitle': WrapCommand.wrapGetter(RenderTitle.renderTitle),
  'ExtensionDetail.resetGithubApiMock': WrapCommand.wrapCommand(GithubApiRequest.handleResetGithubApiMock),
  'ExtensionDetail.resize': WrapCommand.wrapCommand(Resize.resize),
  'ExtensionDetail.saveState': WrapCommand.wrapGetter(SaveState.saveState),
  'ExtensionDetail.selectTab': WrapCommand.wrapAsyncCommand(SelectTab.selectTabWithContext),
  'ExtensionDetail.setComponentState': SetComponentState.setComponentState,
  'ExtensionDetail.terminate': terminate,
}
