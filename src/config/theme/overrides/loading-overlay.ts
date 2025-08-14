import { LoadingOverlay } from '@mantine/core'

// eslint-disable-next-line import/no-anonymous-default-export
export default {
    LoadingOverlay: LoadingOverlay.extend({
        defaultProps: {
            zIndex: 1000,
            overlayProps: {
                radius: 'sm',
                blur: 4
            }
        }
    })
}
