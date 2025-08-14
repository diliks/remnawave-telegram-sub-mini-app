import { Badge } from '@mantine/core'

// eslint-disable-next-line import/no-anonymous-default-export
export default {
    Badge: Badge.extend({
        defaultProps: {
            radius: 'md',
            variant: 'outline'
        }
    })
}
