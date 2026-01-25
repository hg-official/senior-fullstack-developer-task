import { computed } from "vue"
import { useStore } from "vuex"

export function useUsername() {
    const store = useStore()
    return computed(() => store.getters.username)
}
