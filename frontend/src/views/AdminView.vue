<template>
	<div>
		<h1>Admins Page</h1>
		<p>Welcome</p>
	</div>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  computed: {
    ...mapGetters(["username"]),
  },
}
</script>
