import { Tooltip } from '@mantine/core'

// eslint-disable-next-line import/no-anonymous-default-export
export default {
    Tooltip: Tooltip.extend({
        defaultProps: {
            radius: 'md',
            withArrow: true,
            transitionProps: { transition: 'scale-x', duration: 300 },
            arrowSize: 2,
            color: 'gray'
        }
    })
}
