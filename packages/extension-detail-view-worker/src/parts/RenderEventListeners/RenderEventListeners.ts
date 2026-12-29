import { EventExpression } from '@lvce-editor/constants'
import type { DomEventListener } from '../DomEventListener/DomEventListener.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as InputSource from '../InputSource/InputSource.ts'

export const renderEventListeners = (): readonly DomEventListener[] => {
  return [
    {
      name: DomEventListenerFunctions.HandleAdditionalDetailContextMenu,
      params: [
        'handleAdditionalDetailsContextMenu',
        EventExpression.ClientX,
        EventExpression.ClientY,
        'event.target.nodeName',
        EventExpression.TargetHref,
        'event.target.id',
      ],
      preventDefault: true,
    },
    {
      name: DomEventListenerFunctions.HandleClickCategory,
      params: ['handleClickCategory', EventExpression.TargetName],
    },
    {
      name: DomEventListenerFunctions.HandleIconError,
      params: ['handleIconError'],
    },
    {
      name: DomEventListenerFunctions.HandleReadmeContextMenu,
      params: ['handleReadmeContextMenu', EventExpression.ClientX, EventExpression.ClientY, 'event.target.nodeName', EventExpression.TargetHref],
      preventDefault: true,
    },
    {
      name: DomEventListenerFunctions.HandleChangelogContextMenu,
      params: ['handleChangelogContextMenu', EventExpression.ClientX, EventExpression.ClientY, EventExpression.TargetHref],
      preventDefault: true,
    },
    {
      name: DomEventListenerFunctions.HandleImageContextMenu,
      params: ['handleImageContextMenu', EventExpression.ClientX, EventExpression.ClientY],
      preventDefault: true,
    },
    {
      name: DomEventListenerFunctions.HandleHeaderContextMenu,
      params: ['handleHeaderContextMenu'],
      preventDefault: true,
    },
    {
      name: DomEventListenerFunctions.HandleMarkdownImageError,
      params: ['handleMarkdownImageError', 'event.currentTarget.src'],
    },
    {
      name: DomEventListenerFunctions.HandleReadmeScroll,
      params: ['handleScroll', 'event.target.scrollTop', InputSource.User],
      passive: true,
    },
    {
      name: DomEventListenerFunctions.HandleTabsClick,
      params: ['handleTabsClick', EventExpression.TargetName],
    },
    {
      name: DomEventListenerFunctions.HandleFeaturesClick,
      params: ['handleFeaturesClick', EventExpression.TargetName],
    },
    {
      name: DomEventListenerFunctions.HandleClickSize,
      params: ['handleClickSize', EventExpression.TargetName],
    },
    {
      name: DomEventListenerFunctions.HandleClickDisable,
      params: ['handleClickDisable'],
    },
    {
      name: DomEventListenerFunctions.HandleClickEnable,
      params: ['handleClickEnable'],
    },
    {
      name: DomEventListenerFunctions.HandleClickEnableOptions,
      params: ['handleClickEnableOptions', EventExpression.ClientX, EventExpression.ClientY],
    },
    {
      name: DomEventListenerFunctions.HandleClickDisableOptions,
      params: ['handleClickDisableOptions', EventExpression.ClientX, EventExpression.ClientY],
    },
    {
      name: DomEventListenerFunctions.HandleMouseEnterEnable,
      params: ['handleMouseEnterEnable'],
    },
    {
      name: DomEventListenerFunctions.HandleMouseLeaveEnable,
      params: ['handleMouseLeaveEnable'],
    },
    {
      name: DomEventListenerFunctions.HandleClickScrollToTop,
      params: ['handleClickScrollToTop'],
      preventDefault: true,
    },
    {
      name: DomEventListenerFunctions.HandleClickSettings,
      params: ['handleClickSettings', EventExpression.ClientX, EventExpression.ClientY],
    },
    {
      name: DomEventListenerFunctions.HandleReadmeClick,
      params: ['handleReadmeClick', 'event.target.nodeName', EventExpression.TargetHref],
      preventDefault: true,
    },
    {
      name: DomEventListenerFunctions.HandleResourceLinkClick,
      params: ['handleResourceLinkClick', EventExpression.TargetHref, EventExpression.TargetName],
      preventDefault: true,
    },
    {
      name: DomEventListenerFunctions.HandleClickUninstall,
      params: ['handleClickUninstall'],
    },
    {
      name: DomEventListenerFunctions.HandleClickSetColorTheme,
      params: ['handleClickSetColorTheme'],
    },
    {
      name: DomEventListenerFunctions.HandleSelectionChange,
      params: ['handleSelectionChange'],
    },
    {
      name: DomEventListenerFunctions.HandleTabFocus,
      params: ['handleTabFocus', EventExpression.TargetName],
    },
    {
      name: DomEventListenerFunctions.HandleContentsClick,
      params: ['handleContentsClick', EventExpression.TargetName],
    },
  ]
}
