import { RingProgress } from '@mantine/core'

// eslint-disable-next-line import/no-anonymous-default-export
export default {
    RingProgress: RingProgress.extend({
        defaultProps: {
            thickness: 6,
            roundCaps: true
        }
    })
}
