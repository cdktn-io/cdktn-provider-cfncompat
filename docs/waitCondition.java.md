# `waitCondition` Submodule <a name="`waitCondition` Submodule" id="@cdktn/provider-cfncompat.waitCondition"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### WaitCondition <a name="WaitCondition" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition | cfncompat_wait_condition}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.wait_condition.WaitCondition;

WaitCondition.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .handleId(java.lang.String)
//  .signalCount(java.lang.Number)
//  .target(WaitConditionTarget)
//  .timeout(java.lang.Number)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.handleId">handleId</a></code> | <code>java.lang.String</code> | `cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.signalCount">signalCount</a></code> | <code>java.lang.Number</code> | CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.target">target</a></code> | <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a></code> | The resource whose CreationPolicy this is. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.timeout">timeout</a></code> | <code>java.lang.Number</code> | Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default). |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `handleId`<sup>Required</sup> <a name="handleId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.handleId"></a>

- *Type:* java.lang.String

`cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#handle_id | WaitCondition#handle_id}

---

##### `signalCount`<sup>Optional</sup> <a name="signalCount" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.signalCount"></a>

- *Type:* java.lang.Number

CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#signal_count | WaitCondition#signal_count}

---

##### `target`<sup>Optional</sup> <a name="target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.target"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

The resource whose CreationPolicy this is.

Omit for a plain WaitCondition. Adding, removing or changing `type` or `id` replaces the wait.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#target | WaitCondition#target}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.timeout"></a>

- *Type:* java.lang.Number

Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#timeout | WaitCondition#timeout}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.putTarget">putTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetSignalCount">resetSignalCount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetTarget">resetTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetTimeout">resetTimeout</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putTarget` <a name="putTarget" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.putTarget"></a>

```java
public void putTarget(WaitConditionTarget value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.putTarget.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

---

##### `resetSignalCount` <a name="resetSignalCount" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetSignalCount"></a>

```java
public void resetSignalCount()
```

##### `resetTarget` <a name="resetTarget" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetTarget"></a>

```java
public void resetTarget()
```

##### `resetTimeout` <a name="resetTimeout" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetTimeout"></a>

```java
public void resetTimeout()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a WaitCondition resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isConstruct"></a>

```java
import io.cdktn.providers.cfncompat.wait_condition.WaitCondition;

WaitCondition.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformElement"></a>

```java
import io.cdktn.providers.cfncompat.wait_condition.WaitCondition;

WaitCondition.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformResource"></a>

```java
import io.cdktn.providers.cfncompat.wait_condition.WaitCondition;

WaitCondition.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport"></a>

```java
import io.cdktn.providers.cfncompat.wait_condition.WaitCondition;

WaitCondition.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),WaitCondition.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a WaitCondition resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the WaitCondition to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing WaitCondition that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the WaitCondition to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.data">data</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.successCount">successCount</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.target">target</a></code> | <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference">WaitConditionTargetOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.uniqueIds">uniqueIds</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.handleIdInput">handleIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.signalCountInput">signalCountInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.targetInput">targetInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.timeoutInput">timeoutInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.handleId">handleId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.signalCount">signalCount</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.timeout">timeout</a></code> | <code>java.lang.Number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `data`<sup>Required</sup> <a name="data" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.data"></a>

```java
public java.lang.String getData();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `successCount`<sup>Required</sup> <a name="successCount" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.successCount"></a>

```java
public java.lang.Number getSuccessCount();
```

- *Type:* java.lang.Number

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.target"></a>

```java
public WaitConditionTargetOutputReference getTarget();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference">WaitConditionTargetOutputReference</a>

---

##### `uniqueIds`<sup>Required</sup> <a name="uniqueIds" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.uniqueIds"></a>

```java
public java.util.List<java.lang.String> getUniqueIds();
```

- *Type:* java.util.List<java.lang.String>

---

##### `handleIdInput`<sup>Optional</sup> <a name="handleIdInput" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.handleIdInput"></a>

```java
public java.lang.String getHandleIdInput();
```

- *Type:* java.lang.String

---

##### `signalCountInput`<sup>Optional</sup> <a name="signalCountInput" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.signalCountInput"></a>

```java
public java.lang.Number getSignalCountInput();
```

- *Type:* java.lang.Number

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.targetInput"></a>

```java
public IResolvable|WaitConditionTarget getTargetInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

---

##### `timeoutInput`<sup>Optional</sup> <a name="timeoutInput" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.timeoutInput"></a>

```java
public java.lang.Number getTimeoutInput();
```

- *Type:* java.lang.Number

---

##### `handleId`<sup>Required</sup> <a name="handleId" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.handleId"></a>

```java
public java.lang.String getHandleId();
```

- *Type:* java.lang.String

---

##### `signalCount`<sup>Required</sup> <a name="signalCount" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.signalCount"></a>

```java
public java.lang.Number getSignalCount();
```

- *Type:* java.lang.Number

---

##### `timeout`<sup>Required</sup> <a name="timeout" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.timeout"></a>

```java
public java.lang.Number getTimeout();
```

- *Type:* java.lang.Number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### WaitConditionConfig <a name="WaitConditionConfig" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.wait_condition.WaitConditionConfig;

WaitConditionConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .handleId(java.lang.String)
//  .signalCount(java.lang.Number)
//  .target(WaitConditionTarget)
//  .timeout(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.handleId">handleId</a></code> | <code>java.lang.String</code> | `cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.signalCount">signalCount</a></code> | <code>java.lang.Number</code> | CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.target">target</a></code> | <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a></code> | The resource whose CreationPolicy this is. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.timeout">timeout</a></code> | <code>java.lang.Number</code> | Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `handleId`<sup>Required</sup> <a name="handleId" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.handleId"></a>

```java
public java.lang.String getHandleId();
```

- *Type:* java.lang.String

`cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#handle_id | WaitCondition#handle_id}

---

##### `signalCount`<sup>Optional</sup> <a name="signalCount" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.signalCount"></a>

```java
public java.lang.Number getSignalCount();
```

- *Type:* java.lang.Number

CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#signal_count | WaitCondition#signal_count}

---

##### `target`<sup>Optional</sup> <a name="target" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.target"></a>

```java
public WaitConditionTarget getTarget();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

The resource whose CreationPolicy this is.

Omit for a plain WaitCondition. Adding, removing or changing `type` or `id` replaces the wait.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#target | WaitCondition#target}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.timeout"></a>

```java
public java.lang.Number getTimeout();
```

- *Type:* java.lang.Number

Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#timeout | WaitCondition#timeout}

---

### WaitConditionTarget <a name="WaitConditionTarget" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.wait_condition.WaitConditionTarget;

WaitConditionTarget.builder()
    .id(java.lang.String)
    .type(java.lang.String)
//  .minSuccessfulInstancesPercent(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.id">id</a></code> | <code>java.lang.String</code> | Instance id, or Auto Scaling group name. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.type">type</a></code> | <code>java.lang.String</code> | `AWS::EC2::Instance` or `AWS::AutoScaling::AutoScalingGroup`. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.minSuccessfulInstancesPercent">minSuccessfulInstancesPercent</a></code> | <code>java.lang.Number</code> | Auto Scaling groups only: `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent`, 0-100, default 100. Success needs the smallest number of signals whose share of `signal_count`, rounded to a tenth of a percent, reaches it (5 instances at 50 need 3). FAILURE signals fail the wait only once success is impossible. The AWS docs do not state this, but CloudFormation did it in a comparison run (RFC 008 section 5). |

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Instance id, or Auto Scaling group name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#id | WaitCondition#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

`AWS::EC2::Instance` or `AWS::AutoScaling::AutoScalingGroup`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#type | WaitCondition#type}

---

##### `minSuccessfulInstancesPercent`<sup>Optional</sup> <a name="minSuccessfulInstancesPercent" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.minSuccessfulInstancesPercent"></a>

```java
public java.lang.Number getMinSuccessfulInstancesPercent();
```

- *Type:* java.lang.Number

Auto Scaling groups only: `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent`, 0-100, default 100. Success needs the smallest number of signals whose share of `signal_count`, rounded to a tenth of a percent, reaches it (5 instances at 50 need 3). FAILURE signals fail the wait only once success is impossible. The AWS docs do not state this, but CloudFormation did it in a comparison run (RFC 008 section 5).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#min_successful_instances_percent | WaitCondition#min_successful_instances_percent}

---

## Classes <a name="Classes" id="Classes"></a>

### WaitConditionTargetOutputReference <a name="WaitConditionTargetOutputReference" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.wait_condition.WaitConditionTargetOutputReference;

new WaitConditionTargetOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resetMinSuccessfulInstancesPercent">resetMinSuccessfulInstancesPercent</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMinSuccessfulInstancesPercent` <a name="resetMinSuccessfulInstancesPercent" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resetMinSuccessfulInstancesPercent"></a>

```java
public void resetMinSuccessfulInstancesPercent()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.minSuccessfulInstancesPercentInput">minSuccessfulInstancesPercentInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.typeInput">typeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.minSuccessfulInstancesPercent">minSuccessfulInstancesPercent</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `minSuccessfulInstancesPercentInput`<sup>Optional</sup> <a name="minSuccessfulInstancesPercentInput" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.minSuccessfulInstancesPercentInput"></a>

```java
public java.lang.Number getMinSuccessfulInstancesPercentInput();
```

- *Type:* java.lang.Number

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.typeInput"></a>

```java
public java.lang.String getTypeInput();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `minSuccessfulInstancesPercent`<sup>Required</sup> <a name="minSuccessfulInstancesPercent" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.minSuccessfulInstancesPercent"></a>

```java
public java.lang.Number getMinSuccessfulInstancesPercent();
```

- *Type:* java.lang.Number

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.internalValue"></a>

```java
public IResolvable|WaitConditionTarget getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

---



