import React from 'react';
import cx from 'classnames';
import style from './style.module.css';
import {useStore, useSelector} from 'react-redux';
import {actions, selectors} from '@neos-project/neos-ui-redux-store';
import {Icon} from '@neos-project/react-ui-components';

export const NodeTreeItem = (props) => {
    const store = useStore();

    const focusedNodeAddress = useSelector(selectors.CR.Nodes.focusedNodePathSelector);
    const publishableNodes = useSelector(state => state?.cr?.workspaces?.personalWorkspace?.publishableNodes);

    const isFocused = focusedNodeAddress === props.nodeData.contextPath;
    const isDirty = React.useMemo(() => Boolean(publishableNodes.find(i => (
        i?.contextPath === props.nodeData.contextPath ||
        i?.documentContextPath === props.nodeData.contextPath
    ))), [props.nodeData, publishableNodes]);

    const nodeItemClassNames = cx({
        [style.node]: true,
        [style.nodeFocused]: isFocused,
        [style.nodeDirty]: isDirty,
    })

    const onClick = React.useCallback(() => {
        store.dispatch(actions.UI.ContentCanvas.setSrc(props.nodeData?.uri));
        store.dispatch(actions.UI.PageTree.focus(props.nodeData.contextPath));
    }, [store, props.nodeData]);


    const isDisabled = props.nodeData?.properties?._hidden;

    let icon = null;

    const hasTimeableNodeVisibility = props.nodeData?.properties?._hasTimeableNodeVisibility;

    if (hasTimeableNodeVisibility) {
        const circleColor = isDisabled ? 'error' : 'primaryBlue';

        icon = (
            <span className={cx('fa-layers fa-fw', style.iconMargin)}>
               <Icon icon="circle" color={circleColor} />
               <Icon icon="clock" transform="shrink-4"/>
            </span>
        );
    } else if (isDisabled) {
        icon = (
            <span className={cx('fa-layers fa-fw', style.iconMargin)}>
                <Icon icon="circle" color="error" />
                <Icon icon="times" transform="shrink-4"/>
            </span>
        );
    }

    return (
        <div
            className={nodeItemClassNames}
            key={props.nodeData.contextPath}
            onClick={onClick}
            role="button"
        >
            {icon}
            <span className={style.nodeLabel}>
                {props.nodeData?.label}
            </span>
        </div>
    );
}
